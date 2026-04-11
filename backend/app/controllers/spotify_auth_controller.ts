import type { HttpContext } from '@adonisjs/core/http'
import env from '#start/env'
import User from '#models/user'

export default class SpotifyAuthController {
  /**
   * Redirige l'user vers la page de connexion Spotify.
   * Spotify renverra ensuite l'user sur /auth/spotify/callback avec un ?code=
   */
  async redirect({ response }: HttpContext) {
    const url = new URL('https://accounts.spotify.com/authorize')

    url.searchParams.set('client_id', env.get('SPOTIFY_CLIENT_ID'))
    url.searchParams.set('redirect_uri', env.get('SPOTIFY_REDIRECT_URI'))
    url.searchParams.set('response_type', 'code')
    url.searchParams.set(
      'scope',
      'user-read-private user-read-email playlist-modify-public playlist-modify-private user-top-read'
    )

    return response.redirect(url.toString())
  }

  async callback({ request, response, auth }: HttpContext) {
    const code = request.input('code')
    if (!code) {
      return response.status(400).send('Code de Spotify manquant')
    }

    const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Authorization':
          'Basic ' +
          Buffer.from(
            `${env.get('SPOTIFY_CLIENT_ID')}:${env.get('SPOTIFY_CLIENT_SECRET')}`
          ).toString('base64'),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: code,
        redirect_uri: env.get('SPOTIFY_REDIRECT_URI'),
      }).toString(),
    })

    const tokens = (await tokenResponse.json()) as { access_token: string; refresh_token: string }
    const profileResponse = await fetch('https://api.spotify.com/v1/me', {
      method: 'GET',
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    })
    const profile = (await profileResponse.json()) as {
      id: string
      display_name: string
      email: string
      images?: { url: string }[]
    }
    const user = await User.updateOrCreate(
      { spotifyId: profile.id },
      {
        pseudo: profile.display_name,
        email: profile.email,
        imageUrl: profile.images?.[0]?.url ?? null,
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
      }
    )
    await auth.use('web').login(user)
    return response.redirect().toRoute('home')
  }
}
