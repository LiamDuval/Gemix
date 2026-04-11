/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router.get('/', [controllers.Home, 'index']).as('home')

router
  .group(() => {
    router.post('logout', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())

router.get('auth/spotify', [controllers.SpotifyAuth, 'redirect'])
router.get('auth/spotify/callback', [controllers.SpotifyAuth, 'callback'])
router.get('me/top/artists', [controllers.Artists, 'fetchTop']).middleware(middleware.auth())
