import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'spotify_auth.redirect': { paramsTuple?: []; params?: {} }
    'spotify_auth.callback': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'spotify_auth.redirect': { paramsTuple?: []; params?: {} }
    'spotify_auth.callback': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'spotify_auth.redirect': { paramsTuple?: []; params?: {} }
    'spotify_auth.callback': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'session.destroy': { paramsTuple?: []; params?: {} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}