from http.server import HTTPServer, BaseHTTPRequestHandler
import json
import urllib.parse

class SimpleAPI(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/health':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok"}).encode())
        else:
            self.send_response(404)
            self.end_headers()
    
    def do_POST(self):
        if self.path == '/api/optimize':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            response = {
                "visit_order": [0, 1, 2],
                "ordered_points": [
                    {"name": "Warehouse", "lat": 40.7128, "lon": -74.0060},
                    {"name": "Stop 1", "lat": 40.7580, "lon": -73.9855},
                    {"name": "Stop 2", "lat": 40.7489, "lon": -73.9680}
                ],
                "distance_matrix": [[0, 300, 600], [300, 0, 400], [600, 400, 0]],
                "distance_matrix_meters": [[0, 1000, 2000], [1000, 0, 1500], [2000, 1500, 0]],
                "route_geometry": [[40.7128, -74.0060], [40.7580, -73.9855], [40.7489, -73.9680]]
            }
            self.wfile.write(json.dumps(response).encode())
        else:
            self.send_response(404)
            self.end_headers()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

if __name__ == '__main__':
    server = HTTPServer(('localhost', 8000), SimpleAPI)
    print("Backend server running on http://localhost:8000")
    server.serve_forever()
