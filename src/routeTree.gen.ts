import { Route as rootRouteImport } from './routes/__root'
import { Route as IndexRouteImport } from './routes/index'
import { Route as ApplicationHostingRouteImport } from './routes/application-hosting'
import { Route as FreeHostingRouteImport } from './routes/free-hosting'
import { Route as MinecraftRouteImport } from './routes/minecraft'
import { Route as PolicyRouteImport } from './routes/policy'
import { Route as QuestionsRouteImport } from './routes/questions'
import { Route as VpsRouteImport } from './routes/vps'

const IndexRoute = IndexRouteImport.update({
  id: '/',
  path: '/',
  getParentRoute: () => rootRouteImport,
} as any)
const ApplicationHostingRoute = ApplicationHostingRouteImport.update({
  id: '/application-hosting',
  path: '/application-hosting',
  getParentRoute: () => rootRouteImport,
} as any)
const FreeHostingRoute = FreeHostingRouteImport.update({
  id: '/free-hosting',
  path: '/free-hosting',
  getParentRoute: () => rootRouteImport,
} as any)
const MinecraftRoute = MinecraftRouteImport.update({
  id: '/minecraft',
  path: '/minecraft',
  getParentRoute: () => rootRouteImport,
} as any)
const PolicyRoute = PolicyRouteImport.update({
  id: '/policy',
  path: '/policy',
  getParentRoute: () => rootRouteImport,
} as any)
const QuestionsRoute = QuestionsRouteImport.update({
  id: '/questions',
  path: '/questions',
  getParentRoute: () => rootRouteImport,
} as any)
const VpsRoute = VpsRouteImport.update({
  id: '/vps',
  path: '/vps',
  getParentRoute: () => rootRouteImport,
} as any)

export interface FileRoutesByFullPath {
  '/': typeof IndexRoute
  '/application-hosting': typeof ApplicationHostingRoute
  '/free-hosting': typeof FreeHostingRoute
  '/minecraft': typeof MinecraftRoute
  '/policy': typeof PolicyRoute
  '/questions': typeof QuestionsRoute
  '/vps': typeof VpsRoute
}
export interface FileRoutesByTo {
  '/': typeof IndexRoute
  '/application-hosting': typeof ApplicationHostingRoute
  '/free-hosting': typeof FreeHostingRoute
  '/minecraft': typeof MinecraftRoute
  '/policy': typeof PolicyRoute
  '/questions': typeof QuestionsRoute
  '/vps': typeof VpsRoute
}
export interface FileRoutesById {
  __root__: typeof rootRouteImport
  '/': typeof IndexRoute
  '/application-hosting': typeof ApplicationHostingRoute
  '/free-hosting': typeof FreeHostingRoute
  '/minecraft': typeof MinecraftRoute
  '/policy': typeof PolicyRoute
  '/questions': typeof QuestionsRoute
  '/vps': typeof VpsRoute
}
export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath
  fullPaths:
    | '/'
    | '/application-hosting'
    | '/free-hosting'
    | '/minecraft'
    | '/policy'
    | '/questions'
    | '/vps'
  fileRoutesByTo: FileRoutesByTo
  to:
    | '/'
    | '/application-hosting'
    | '/free-hosting'
    | '/minecraft'
    | '/policy'
    | '/questions'
    | '/vps'
  id:
    | '__root__'
    | '/'
    | '/application-hosting'
    | '/free-hosting'
    | '/minecraft'
    | '/policy'
    | '/questions'
    | '/vps'
  fileRoutesById: FileRoutesById
}
export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute
  ApplicationHostingRoute: typeof ApplicationHostingRoute
  FreeHostingRoute: typeof FreeHostingRoute
  MinecraftRoute: typeof MinecraftRoute
  PolicyRoute: typeof PolicyRoute
  QuestionsRoute: typeof QuestionsRoute
  VpsRoute: typeof VpsRoute
}

declare module '@tanstack/react-router' {
  interface FileRoutesByPath {
    '/': {
      id: '/'
      path: '/'
      fullPath: '/'
      preLoaderRoute: typeof IndexRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/application-hosting': {
      id: '/application-hosting'
      path: '/application-hosting'
      fullPath: '/application-hosting'
      preLoaderRoute: typeof ApplicationHostingRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/free-hosting': {
      id: '/free-hosting'
      path: '/free-hosting'
      fullPath: '/free-hosting'
      preLoaderRoute: typeof FreeHostingRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/minecraft': {
      id: '/minecraft'
      path: '/minecraft'
      fullPath: '/minecraft'
      preLoaderRoute: typeof MinecraftRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/policy': {
      id: '/policy'
      path: '/policy'
      fullPath: '/policy'
      preLoaderRoute: typeof PolicyRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/questions': {
      id: '/questions'
      path: '/questions'
      fullPath: '/questions'
      preLoaderRoute: typeof QuestionsRouteImport
      parentRoute: typeof rootRouteImport
    }
    '/vps': {
      id: '/vps'
      path: '/vps'
      fullPath: '/vps'
      preLoaderRoute: typeof VpsRouteImport
      parentRoute: typeof rootRouteImport
    }
  }
}

const rootRouteChildren: RootRouteChildren = {
  IndexRoute: IndexRoute,
  ApplicationHostingRoute: ApplicationHostingRoute,
  FreeHostingRoute: FreeHostingRoute,
  MinecraftRoute: MinecraftRoute,
  PolicyRoute: PolicyRoute,
  QuestionsRoute: QuestionsRoute,
  VpsRoute: VpsRoute,
}
export const routeTree = rootRouteImport
  ._addFileChildren(rootRouteChildren)
  ._addFileTypes<FileRouteTypes>()

import type { getRouter } from './router.tsx'
import type { startInstance } from './start.ts'
declare module '@tanstack/react-start' {
  interface Register {
    ssr: true
    router: Awaited<ReturnType<typeof getRouter>>
    config: Awaited<ReturnType<typeof startInstance.getOptions>>
  }
}
