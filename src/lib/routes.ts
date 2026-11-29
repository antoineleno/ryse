export const routes = {
  home: '/',
  about: '/about',
  board: '/board',
  expertise: '/expertise',
  sectors: '/sectors',
  projects: '/projects',
  where: '/about#where',
  mission: '/about#mission',
  approach: '/expertise#approach',
  network: '/about#network',
  experts: '/experts',
  contact: '/contact',
} as const

export type RouteId = keyof typeof routes

export const navRoutes = [
  { id: 'home', path: routes.home },
  { id: 'about', path: routes.about },
  { id: 'board', path: routes.board },
  { id: 'expertise', path: routes.expertise },
  { id: 'sectors', path: routes.sectors },
  { id: 'projects', path: routes.projects },
  { id: 'experts', path: routes.experts },
] as const
