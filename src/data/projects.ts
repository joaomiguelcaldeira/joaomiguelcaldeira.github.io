export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
  locked?: string; // text shown when there's no public link
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'reopen-sessions',
    description:
      'A Claude Code plugin that restores your sessions after a restart: type claude, pick the ones you want, and each opens in its own terminal tab, in its own folder, with its conversation.',
    tags: ['TypeScript', 'Claude Code'],
    link: 'https://github.com/joaomiguelcaldeira/reopen-sessions',
    linkLabel: 'View on GitHub',
    featured: true,
  },
  {
    title: 'Ricochet Robots Solver',
    description:
      'Solves the Ricochet Robots puzzle in the fewest moves by formulating it as a tree-search problem and traversing it with the RBFS (Recursive Best-First Search) algorithm.',
    tags: ['Python', 'Search Tree', 'RBFS'],
    link: 'https://github.com/joaomiguelcaldeira/Ricochet-Robots',
    linkLabel: 'View on GitHub',
    featured: true,
  },
  {
    title: 'Portfolio v2',
    description:
      'This very website, built with Astro: full-screen scroll-snap sections, an interactive particle backdrop and a tabbed experience timeline.',
    tags: ['Astro', 'CSS', 'JavaScript'],
    link: 'https://github.com/joaomiguelcaldeira/joaomiguelcaldeira.github.io',
    linkLabel: 'View on GitHub',
    featured: true,
  },
  {
    title: 'Vertex Capacity Graph',
    description:
      "Implements Dinic's algorithm to compute maximum flow in a quadrangular graph with vertex capacities and super-sources, solving a conceptual optimization problem.",
    tags: ['C++', 'Graphs', 'Max Flow'],
    link: 'https://github.com/joaomiguelcaldeira/Vertex-Capacity-Graph',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Circular String Linearization',
    description:
      "Finds the smallest lexicographic cyclic rotation of a string in linear time by building a Suffix Tree with Ukkonen's algorithm.",
    tags: ['C', 'Suffix Tree'],
    link: 'https://github.com/joaomiguelcaldeira/Circular-String-Linearization',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'MST with Union-Find',
    description:
      "Maximum connectivity at minimum cost for a transportation network: Kruskal's algorithm finding the minimum spanning tree using a Union-Find (by rank) data structure.",
    tags: ['C', 'Graphs', 'MST', 'Union-Find'],
    link: 'https://github.com/joaomiguelcaldeira/MST-Union-Find',
    linkLabel: 'View on GitHub',
  },
];
