import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { Search, MapPin, Truck, Bike, Car, Zap, Plus, X } from 'lucide-react'

// Fix leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

function App() {
  const [warehouse, setWarehouse] = useState(null)
  const [stops, setStops] = useState([])
  const [vehicleType, setVehicleType] = useState('van')
  const [optimized, setOptimized] = useState(null)
  const [loading, setLoading] = useState(false)

  const [totalDistanceKm, setTotalDistanceKm] = useState(null)
  const [etaMinutes, setEtaMinutes] = useState(null)

  const [warehouseQuery, setWarehouseQuery] = useState('')
  const [stopQuery, setStopQuery] = useState('')
  const [warehouseResults, setWarehouseResults] = useState([])
  const [stopResults, setStopResults] = useState([])

  const warehouseTimeoutRef = useRef(null)
  const stopTimeoutRef = useRef(null)

  const [debouncedWarehouseQuery, setDebouncedWarehouseQuery] = useState('')
  const [debouncedStopQuery, setDebouncedStopQuery] = useState('')

  const searchPlaces = async (query, setResults) => {
    if (!query.trim()) {
      setResults([])
      return
    }
    try {
      const response = await axios.get('https://nominatim.openstreetmap.org/search', {
        params: {
          format: 'json',
          q: `${query} Tamil Nadu`,
          countrycodes: 'IN',
          limit: 5,
        },
      })
      setResults(response.data)
    } catch (error) {
      console.error('Search error:', error)
      setResults([])
    }
  }

  useEffect(() => {
    if (debouncedWarehouseQuery) {
      searchPlaces(debouncedWarehouseQuery, setWarehouseResults)
    } else {
      setWarehouseResults([])
    }
  }, [debouncedWarehouseQuery])

  useEffect(() => {
    if (debouncedStopQuery) {
      searchPlaces(debouncedStopQuery, setStopResults)
    } else {
      setStopResults([])
    }
  }, [debouncedStopQuery])

  const handleOptimize = async () => {
    if (!warehouse || stops.length === 0) {
      alert('Please select a warehouse and add at least one stop.')
      return
    }
    setLoading(true)
    try {
      const response = await axios.post('http://localhost:8000/api/optimize', {
        warehouse,
        stops,
        vehicle_type: vehicleType,
      })
      setOptimized(response.data)

      const order = response.data?.visit_order || []
      const durationMatrix = response.data?.distance_matrix || []
      const distanceMatrixMeters = response.data?.distance_matrix_meters || []

      let totalSeconds = 0
      let totalMeters = 0
      for (let i = 0; i < order.length - 1; i++) {
        const a = order[i]
        const b = order[i + 1]
        const dur = durationMatrix?.[a]?.[b]
        const dist = distanceMatrixMeters?.[a]?.[b]
        if (typeof dur === 'number') totalSeconds += dur
        if (typeof dist === 'number') totalMeters += dist
      }

      const speedByVehicleKmph = {
        bike: 35,
        van: 45,
        truck: 30,
      }
      const speed = speedByVehicleKmph[vehicleType] || 45

      const distKm = totalMeters > 0 ? Number((totalMeters / 1000).toFixed(1)) : null
      const etaMin = distKm != null ? Math.round((distKm / speed) * 60) : (totalSeconds > 0 ? Math.round(totalSeconds / 60) : null)

      setTotalDistanceKm(distKm)
      setEtaMinutes(etaMin)
    } catch (error) {
      console.error('Optimize error:', error)
      alert('Optimization failed. Check console.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (stops.length === 0) {
      setTotalDistanceKm(null)
      setEtaMinutes(null)
      setOptimized(null)
    }
  }, [stops.length])

  const defaultCenter = [11.1271, 78.6569] // Tamil Nadu center
  const defaultZoom = 8

  const FitBounds = ({ optimized, points }) => {
    const map = useMap()
    useEffect(() => {
      if (points.length > 0) {
        const bounds = L.latLngBounds(points.map(p => [p.lat, p.lon]))
        map.fitBounds(bounds, { padding: [20, 20] })
      }
    }, [points, map])
    useEffect(() => {
      if (optimized && optimized.route_geometry.length > 0) {
        const polylineBounds = L.latLngBounds(optimized.route_geometry.map(([lat, lon]) => [lat, lon]))
        map.fitBounds(polylineBounds, { padding: [20, 20] })
      }
    }, [optimized, map])
    return null
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">SmartRoute AI</h1>
            <p className="text-xs md:text-sm text-white/80">AI Route Optimization Engine for Logistics</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-white/80">
            <span className="px-2 py-1 rounded-full bg-white/10">OSM + OSRM</span>
            <span className="px-2 py-1 rounded-full bg-white/10">OR-Tools TSP</span>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[360px_1fr] overflow-hidden">
        <aside className="border-r bg-white overflow-y-auto">
          <div className="p-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-slate-900">Plan Inputs</h2>
                <span className="text-xs text-slate-500">Tamil Nadu focused</span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Warehouse</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={warehouseQuery}
                      onChange={(e) => {
                        setWarehouseQuery(e.target.value)
                        if (warehouseTimeoutRef.current) clearTimeout(warehouseTimeoutRef.current)
                        warehouseTimeoutRef.current = setTimeout(() => setDebouncedWarehouseQuery(e.target.value), 300)
                      }}
                      placeholder="Search warehouse location"
                      className="w-full pl-10 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {(warehouseQuery.trim().length > 0) && (
                      <div className="absolute z-50 left-0 right-0 mt-2 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden max-h-60 overflow-y-auto">
                        {warehouseResults.length > 0 ? (
                          warehouseResults.map((place) => (
                            <button
                              key={place.place_id}
                              type="button"
                              onClick={() => {
                                setWarehouse({
                                  name: place.display_name,
                                  lat: parseFloat(place.lat),
                                  lon: parseFloat(place.lon),
                                })
                                setWarehouseQuery('')
                                setDebouncedWarehouseQuery('')
                                setWarehouseResults([])
                              }}
                              className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50 border-b last:border-b-0"
                            >
                              {place.display_name}
                            </button>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-sm text-slate-500">No results. Try a more specific name.</div>
                        )}
                      </div>
                    )}
                  </div>
                  {warehouse && (
                    <div className="mt-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2">
                      Selected: {warehouse.name}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1 flex items-center gap-1">
                    <Plus className="w-4 h-4" /> Add Delivery Stop
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={stopQuery}
                      onChange={(e) => {
                        setStopQuery(e.target.value)
                        if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current)
                        stopTimeoutRef.current = setTimeout(() => setDebouncedStopQuery(e.target.value), 300)
                      }}
                      placeholder="Search delivery location"
                      className="w-full pl-10 pr-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {(stopQuery.trim().length > 0) && (
                      <div className="absolute z-50 left-0 right-0 mt-2 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden max-h-60 overflow-y-auto">
                        {stopResults.length > 0 ? (
                          stopResults.map((place) => (
                            <button
                              key={place.place_id}
                              type="button"
                              onClick={() => {
                                setStops([
                                  ...stops,
                                  {
                                    name: place.display_name,
                                    lat: parseFloat(place.lat),
                                    lon: parseFloat(place.lon),
                                  },
                                ])
                                setStopQuery('')
                                setDebouncedStopQuery('')
                                setStopResults([])
                              }}
                              className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50 border-b last:border-b-0"
                            >
                              {place.display_name}
                            </button>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-sm text-slate-500">No results. Try a more specific name.</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Vehicle</label>
                    <div className="flex rounded-xl border border-slate-200 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setVehicleType('bike')}
                        className={`flex-1 px-3 py-2 text-sm font-medium flex items-center justify-center gap-1 ${vehicleType === 'bike' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                      >
                        <Bike className="w-4 h-4" /> Bike
                      </button>
                      <button
                        type="button"
                        onClick={() => setVehicleType('van')}
                        className={`flex-1 px-3 py-2 text-sm font-medium flex items-center justify-center gap-1 ${vehicleType === 'van' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                      >
                        <Car className="w-4 h-4" /> Van
                      </button>
                      <button
                        type="button"
                        onClick={() => setVehicleType('truck')}
                        className={`flex-1 px-3 py-2 text-sm font-medium flex items-center justify-center gap-1 ${vehicleType === 'truck' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                      >
                        <Truck className="w-4 h-4" /> Truck
                      </button>
                    </div>
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handleOptimize}
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300"
                    >
                      <Zap className="w-4 h-4" /> {loading ? 'Optimizing…' : 'Optimize'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-900">Stops</h3>
                <span className="text-xs text-slate-500">{stops.length} added</span>
              </div>
              <div className="space-y-2">
                {stops.length === 0 && (
                  <div className="text-sm text-slate-500">Add delivery stops to build a route.</div>
                )}
                {stops.map((stop, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <div className="mt-0.5 w-6 h-6 flex items-center justify-center rounded-lg bg-slate-900 text-white text-xs font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-slate-900 truncate">{stop.name}</div>
                    </div>
                    <button
                      onClick={() => setStops(stops.filter((_, i) => i !== index))}
                      className="text-slate-400 hover:text-red-600"
                      title="Remove"
                      type="button"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <main className="relative">
          <div className="absolute left-4 right-4 top-4 z-[1000] pointer-events-none">
            <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur shadow-sm p-4 pointer-events-auto">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-slate-900">Route Summary</h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 shadow-sm">
                  <p className="text-xs text-slate-500">Total Stops</p>
                  <h2 className="text-xl font-bold text-slate-900">{stops.length}</h2>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 shadow-sm">
                  <p className="text-xs text-slate-500">Estimated Distance</p>
                  <h2 className="text-xl font-bold text-slate-900">{totalDistanceKm != null ? `${totalDistanceKm} km` : '—'}</h2>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 shadow-sm">
                  <p className="text-xs text-slate-500">Estimated ETA</p>
                  <h2 className="text-xl font-bold text-slate-900">{etaMinutes != null ? `${etaMinutes} min` : '—'}</h2>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 shadow-sm">
                  <p className="text-xs text-slate-500">Selected Vehicle</p>
                  <h2 className="text-xl font-bold text-slate-900">{vehicleType === 'truck' ? 'Lorry' : vehicleType.charAt(0).toUpperCase() + vehicleType.slice(1)}</h2>
                </div>
              </div>
            </div>
          </div>

          {loading && (
            <div className="absolute inset-0 z-20 bg-white/60 backdrop-blur-sm flex items-center justify-center">
              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm px-4 py-3 text-sm text-slate-700">
                Optimizing route…
              </div>
            </div>
          )}
          <div className="absolute inset-0 pt-28">
            <MapContainer center={defaultCenter} zoom={defaultZoom} className="h-full w-full">
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <FitBounds optimized={optimized} points={[warehouse, ...stops].filter(Boolean)} />
              {warehouse && (
                <Marker position={[warehouse.lat, warehouse.lon]}>
                  <Popup>Warehouse: {warehouse.name}</Popup>
                </Marker>
              )}
              {stops.map((stop, index) => (
                <Marker key={index} position={[stop.lat, stop.lon]}>
                  <Popup>Stop {index + 1}: {stop.name}</Popup>
                </Marker>
              ))}
              {optimized && optimized.route_geometry && (
                <Polyline
                  positions={optimized.route_geometry.map(([lat, lon]) => [lat, lon])}
                  color="#2563eb"
                  weight={5}
                  opacity={0.9}
                />
              )}
            </MapContainer>
          </div>

          {optimized && (
            <div className="absolute left-4 right-4 bottom-4 z-10">
              <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur shadow-sm p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-slate-900">Optimized Delivery Order</h3>
                  <span className="text-xs text-slate-500">{optimized.ordered_points.length} points</span>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {optimized.ordered_points.map((point, index) => (
                    <div
                      key={index}
                      className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2"
                      title={point.name}
                    >
                      <div className="text-[11px] text-slate-500">{index + 1}</div>
                      <div className="text-sm font-medium text-slate-900 max-w-[240px] truncate">{point.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
