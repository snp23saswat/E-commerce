import express from 'express'
import products from './products.json' with { type: 'json' }

const app = express()
app.disable('x-powered-by')

app.get('/products', (req, res) => {
  res.json(products)
})

app.get('/products/categories', (req, res) => {
  const categories = [...new Set(products.map((p) => p.category))].filter(Boolean)
  res.json(categories)
})

app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const p = products.find((x) => Number(x.id) === id)
  if (!p) return res.status(404).json({ message: 'Product not found' })
  res.json(p)
})

const port = Number(process.env.PORT) || 5175
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Mock API listening on http://localhost:${port}`)
})

