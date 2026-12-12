export const gameAIClips = [
  {
    id: 'grid-main', title: 'Grid Navigation', duration: '0:38',
    video: 'grid-main.mp4', poster: 'grid-main.jpg',
    description: 'Move obstacles to update grid walkability, switch between four-way and eight-way movement, and inspect the grid adjacency graph.',
    moments: ['Obstacle placement & walkability updates', '4-way / 8-way movement', 'Grid Connectivity'],
  },
  {
    id: 'grid-search-algorithms', title: 'Search Algorithms on a Grid', duration: '1:04',
    video: 'grid-search-algorithms.mp4', poster: 'grid-search-algorithms.jpg',
    description: 'Explore how search strategies visit the grid and produce different routes through the same obstacle layout. The recording shows search visualizations and an agent following the resulting paths.',
    moments: ['Breadth First · Depth First · Random Depth First', 'Greedy Simple · Greedy Best First', 'Dijkstra · A*'],
  },
  {
    id: 'path-network', title: 'Path Network Navigation', duration: '0:39',
    video: 'path-network.mp4', poster: 'path-network.jpg',
    description: 'Add navigation nodes, inspect the connections around obstacles, and follow A* routes through the resulting path network. Newly placed nodes change the available graph connections.',
    moments: ['Adding Navigation Nodes', 'Graph connections around obstacles', 'A* search & path following'],
  },
  {
    id: 'navmesh', title: 'NavMesh & Portal Midpoints', duration: '0:33',
    video: 'navmesh.mp4', poster: 'navmesh.jpg',
    description: 'Represent walkable space with convex regions and connect them through shared edges, or portals. Each portal midpoint becomes a graph node; a route enters and leaves a region through these fixed points. This simple construction can introduce detours and angular paths.',
    moments: ['Convex navigation regions', 'Portal Midpoint Navigation', 'Obstacle layout changes & path following'],
  },
];
