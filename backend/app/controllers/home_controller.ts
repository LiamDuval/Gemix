import type { HttpContext } from '@adonisjs/core/http'

export default class HomeController {
  async index({ view, auth }: HttpContext) {
    return view.render('pages/home', { user: auth.user! })
  }
}
