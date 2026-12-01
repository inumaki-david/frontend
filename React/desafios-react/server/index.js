import cors from 'cors'
import express from 'express'
import { randomUUID } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const app = express()
const port = Number(process.env.API_PORT) || 3001
const dataPath = fileURLToPath(new URL('./data/products.json', import.meta.url))

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }))
app.use(express.json())

async function readProducts() {
  return JSON.parse(await readFile(dataPath, 'utf8'))
}

async function writeProducts(products) {
  await writeFile(dataPath, `${JSON.stringify(products, null, 2)}\n`)
}

function isValidProduct(product) {
  return (
    product !== null &&
    typeof product === 'object' &&
    typeof product.name === 'string' &&
    product.name.trim().length > 0 &&
    typeof product.category === 'string' &&
    product.category.trim().length > 0 &&
    Number.isFinite(Number(product.price)) &&
    Number(product.price) > 0 &&
    typeof product.description === 'string' &&
    Number.isFinite(Number(product.discount ?? 0)) &&
    Number(product.discount ?? 0) >= 0 &&
    Number(product.discount ?? 0) <= 90
  )
}

app.get('/api/products', async (_request, response, next) => {
  try {
    response.json(await readProducts())
  } catch (error) {
    next(error)
  }
})

app.get('/api/products/:id', async (request, response, next) => {
  try {
    const product = (await readProducts()).find((item) => item.id === request.params.id)
    if (!product) return response.status(404).json({ message: 'Produto não encontrado.' })
    return response.json(product)
  } catch (error) {
    return next(error)
  }
})

app.post('/api/products', async (request, response, next) => {
  try {
    if (!isValidProduct(request.body)) {
      return response.status(400).json({ message: 'Informe nome, categoria, preço válido e descrição.' })
    }

    const products = await readProducts()
    const product = {
      id: randomUUID(),
      ...request.body,
      name: request.body.name.trim(),
      category: request.body.category.trim(),
      price: Number(request.body.price),
    }
    products.unshift(product)
    await writeProducts(products)
    return response.status(201).json(product)
  } catch (error) {
    return next(error)
  }
})

app.put('/api/products/:id', async (request, response, next) => {
  try {
    if (!isValidProduct(request.body)) {
      return response.status(400).json({ message: 'Informe nome, categoria, preço válido e descrição.' })
    }

    const products = await readProducts()
    const index = products.findIndex((item) => item.id === request.params.id)
    if (index === -1) return response.status(404).json({ message: 'Produto não encontrado.' })

    products[index] = {
      ...products[index],
      ...request.body,
      name: request.body.name.trim(),
      category: request.body.category.trim(),
      price: Number(request.body.price),
    }
    await writeProducts(products)
    return response.json(products[index])
  } catch (error) {
    return next(error)
  }
})

app.delete('/api/products/:id', async (request, response, next) => {
  try {
    const products = await readProducts()
    const remaining = products.filter((item) => item.id !== request.params.id)
    if (remaining.length === products.length) {
      return response.status(404).json({ message: 'Produto não encontrado.' })
    }

    await writeProducts(remaining)
    return response.status(204).end()
  } catch (error) {
    return next(error)
  }
})

app.use((error, _request, response, _next) => {
  console.error('Erro na API:', error)
  response.status(500).json({ message: 'Ocorreu um erro interno. Tente novamente.' })
})

app.listen(port, () => {
  console.log(`API disponível em http://localhost:${port}`)
})
