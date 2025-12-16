import { Location, Graph } from '../types';

// Calculate distance between two points using Haversine formula
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in km
  return distance;
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

// Build a graph from locations
export function buildGraph(locations: Location[]): Graph {
  const graph: Graph = {};
  
  // Initialize graph with all locations
  locations.forEach(location => {
    graph[location.id] = {};
  });
  
  // Calculate distances between all locations
  for (let i = 0; i < locations.length; i++) {
    for (let j = 0; j < locations.length; j++) {
      if (i !== j) {
        const distance = calculateDistance(
          locations[i].lat, 
          locations[i].lng, 
          locations[j].lat, 
          locations[j].lng
        );
        graph[locations[i].id][locations[j].id] = distance;
      }
    }
  }
  
  return graph;
}

// Dijkstra's algorithm to find shortest path
export function dijkstra(graph: Graph, startNode: string): { distances: Record<string, number>, previousNodes: Record<string, string | null> } {
  const nodes = Object.keys(graph);
  const distances: Record<string, number> = {};
  const previousNodes: Record<string, string | null> = {};
  const unvisitedNodes = new Set(nodes);
  
  // Initialize distances and previous nodes
  nodes.forEach(node => {
    distances[node] = node === startNode ? 0 : Infinity;
    previousNodes[node] = null;
  });
  
  while (unvisitedNodes.size > 0) {
    // Find the unvisited node with the smallest distance
    let currentNode = '';
    let smallestDistance = Infinity;
    
    unvisitedNodes.forEach(node => {
      if (distances[node] < smallestDistance) {
        smallestDistance = distances[node];
        currentNode = node;
      }
    });
    
    // If we can't find a node with a finite distance, we're done
    if (smallestDistance === Infinity) break;
    
    // Remove the current node from unvisited
    unvisitedNodes.delete(currentNode);
    
    // Update distances to neighboring nodes
    Object.keys(graph[currentNode]).forEach(neighbor => {
      if (unvisitedNodes.has(neighbor)) {
        const tentativeDistance = distances[currentNode] + graph[currentNode][neighbor];
        if (tentativeDistance < distances[neighbor]) {
          distances[neighbor] = tentativeDistance;
          previousNodes[neighbor] = currentNode;
        }
      }
    });
  }
  
  return { distances, previousNodes };
}

// Find optimal route for collection
export function findOptimalRoute(locations: Location[], startLocationId: string): string[] {
  const graph = buildGraph(locations);
  const { distances, previousNodes } = dijkstra(graph, startLocationId);
  
  // Sort locations by distance
  const sortedLocations = Object.keys(distances)
    .filter(id => id !== startLocationId)
    .sort((a, b) => distances[a] - distances[b]);
  
  // Create route starting with the start location
  const route = [startLocationId, ...sortedLocations];
  
  return route;
}