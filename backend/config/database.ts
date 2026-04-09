import app from '@adonisjs/core/services/app'
import { defineConfig } from '@adonisjs/lucid'
import env from '#start/env' // Vérifie que cette ligne pointe bien vers ton fichier env

const dbConfig = defineConfig({
  /**
   * On dit à Adonis d'aller chercher la connexion dans le .env
   * Si DB_CONNECTION n'est pas défini, il prendra 'pg' par défaut
   */
  connection: env.get('DB_CONNECTION') || 'pg',

  prettyPrintDebugQueries: true,

  connections: {
    /**
     * PostgreSQL connection activée
     */
    pg: {
      client: 'pg',
      connection: {
        host: env.get('DB_HOST'),
        port: Number(env.get('DB_PORT')),
        user: env.get('DB_USER'),
        password: env.get('DB_PASSWORD'),
        database: env.get('DB_DATABASE'),
      },
      migrations: {
        naturalSort: true,
        paths: ['database/migrations'],
      },
      debug: app.inDev,
    },
  },
})

export default dbConfig
// À ajouter temporairement pour tester
console.log('Tentative de connexion avec :', {
  host: env.get('DB_HOST'),
  user: env.get('DB_USER'),
  pass: env.get('DB_PASSWORD') ? '****' : 'VIDE/UNDEFINED',
  db: env.get('DB_DATABASE'),
})
