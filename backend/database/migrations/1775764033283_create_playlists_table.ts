import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'playlists'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id_playlist').primary().defaultTo(this.db.rawQuery('gen_random_uuid()').knexQuery)
      table.string('spotify_playlist_id', 255).nullable()
      table.string('nom_playlist', 100).notNullable()
      table.text('description_ia')
      table.uuid('id_user').references('id_user').inTable('users').onDelete('CASCADE')
      table.timestamp('created_at', { useTz: true })
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
