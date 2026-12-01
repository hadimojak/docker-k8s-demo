import express from 'express'

const app = express()
const port = Number(process.env.PORT) || 3000

app.get('/health', (_req, res) => {
  res.json({ status: 'OK' })
})

app.get('/api/messages', (_req, res) => {
  res.json({ message: 'سلام از کانتینر backend' })
})

app.listen(port, '0.0.0.0', () => {
  console.log(`server is running on ${port}`)
})
