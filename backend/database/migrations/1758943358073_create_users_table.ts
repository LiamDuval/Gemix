import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id_user').primary().defaultTo(this.db.rawQuery('gen_random_uuid()').knexQuery)
      table.string('spotify_id', 255).unique().notNullable()
      table.string('pseudo', 100)
      table.string('email', 255)
      table.string('image_url', 255)
      table.text('access_token')
      table.text('refresh_token')
      table.timestamp('created_at', { useTz: true })
      table.timestamp('updated_at', { useTz: true })
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
