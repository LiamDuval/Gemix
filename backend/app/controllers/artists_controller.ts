import Artist from '#models/artist'
import UserFavArtist from '#models/user_fav_artist'
import { type HttpContext } from '@adonisjs/core/http'

export default class ArtistsController {
  async fetchTop({ auth, response }: HttpContext) {
    const user = auth.user!
    const spotifyResponse = await fetch('https://api.spotify.com/v1/me/top/artists?limit=10', {
      headers: { Authorization: `Bearer ${user.accessToken}` },
    })
    const topArtists = (await spotifyResponse.json()) as { items: any[] }
    if (spotifyResponse.status !== 200) {
      return response.status(spotifyResponse.status).send(topArtists)
    }
    for (const artist of topArtists.items) {
      await Artist.updateOrCreate(
        { idSpotifyArtist: artist.id },
        {
          nom: artist.name,
          imageUrl: artist.images?.[0]?.url ?? null,
          genrePrincipal: artist.genres?.[0] ?? null,
        }
      )
      await UserFavArtist.updateOrCreate({ idUser: user.idUser, idSpotifyArtist: artist.id }, {})
    }
    return response.json(topArtists)
  }
}
