from __future__ import annotations

from typing import List
import itertools


def solve_tsp_ortools(matrix: List[List[int]]) -> List[int]:
    """Simple nearest neighbor TSP solver as fallback without ortools"""
    n = len(matrix)
    if n == 0:
        return []
    if n == 1:
        return [0]
    
    # Simple nearest neighbor approach
    unvisited = set(range(n))
    current = 0  # Start from warehouse (index 0)
    route = [current]
    unvisited.remove(current)
    
    while unvisited:
        nearest = min(unvisited, key=lambda x: matrix[current][x])
        route.append(nearest)
        unvisited.remove(nearest)
        current = nearest
    
    return route
