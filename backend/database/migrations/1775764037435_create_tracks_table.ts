import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tracks'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.string('id_spotify_track', 255).primary()
      table.string('titre', 255).notNullable()
      table.string('album_name', 255)
      table.text('preview_url')
      table.integer('duration_ms')
      table.timestamp('created_at', { useTz: true })
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
