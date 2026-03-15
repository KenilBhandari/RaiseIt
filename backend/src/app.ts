import express from "express"
import newsRoutes from './routes/news.route.js'
import cors from 'cors'

const app = express()

app.use(cors())

app.use(express.json())

app.use('/api/news', newsRoutes)

export default app;
