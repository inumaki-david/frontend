import { useEffect, useState } from 'react'
import { productsApi } from '../services/productsApi.js'

const STORAGE_KEY = 'casa-co-products'

function getCachedProducts() {
  try {
    const cached = localStorage.getItem(STORAGE_KEY)
    const parsed = cached ? JSON.parse(cached) : []
    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    console.error('Não foi possível recuperar o catálogo salvo.', error)
    return []
  }
}

export function useProducts() {
  const [products, setProducts] = useState(getCachedProducts)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    productsApi
      .list()
      .then((items) => {
        if (!active) return
        setProducts(items)
        setError('')
      })
      .catch((requestError) => {
        if (active) setError(requestError.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  }, [products])

  async function createProduct(product) {
    const created = await productsApi.create(product)
    setProducts((current) => [created, ...current])
    setError('')
    return created
  }

  async function updateProduct(id, product) {
    const updated = await productsApi.update(id, product)
    setProducts((current) =>
      current.map((item) => (item.id === id ? updated : item)),
    )
    setError('')
    return updated
  }

  async function deleteProduct(id) {
    await productsApi.remove(id)
    setProducts((current) => current.filter((item) => item.id !== id))
    setError('')
  }

  return { products, loading, error, createProduct, updateProduct, deleteProduct }
}
