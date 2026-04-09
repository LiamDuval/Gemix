import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'artists'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.string('id_spotify_artist', 255).primary() // ID Spotify en PK
      table.string('nom', 255).notNullable()
      table.text('image_url')
      table.string('genre_principal', 100)
      table.timestamp('created_at', { useTz: true })
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
