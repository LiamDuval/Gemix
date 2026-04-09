import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'playlist_tracks'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id_playlist').references('id_playlist').inTable('playlists').onDelete('CASCADE')
      table
        .string('id_spotify_track')
        .references('id_spotify_track')
        .inTable('tracks')
        .onDelete('CASCADE')
      table.primary(['id_playlist', 'id_spotify_track'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
