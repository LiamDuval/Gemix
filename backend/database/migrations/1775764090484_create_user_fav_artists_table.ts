import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'user_fav_artists'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id_user').references('id_user').inTable('users').onDelete('CASCADE')
      table
        .string('id_spotify_artist')
        .references('id_spotify_artist')
        .inTable('artists')
        .onDelete('CASCADE')
      table.timestamp('created_at', { useTz: true })
      table.primary(['id_user', 'id_spotify_artist'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
