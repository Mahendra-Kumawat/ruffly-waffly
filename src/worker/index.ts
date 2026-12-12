import { Hono } from 'hono'

import api from './api'

// The Worker in front of the static site: API routes first, then static assets.
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

app.route('/', api)

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
