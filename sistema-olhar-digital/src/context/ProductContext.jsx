import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api, endpoints } from '../api/client'

const ProductContext = createContext(null)

export function ProductProvider({ children }) {
  const [items, setItems] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchProducts = async () => {
    setLoading(true); setError(null)
    try {
      const { data } = await api.get(endpoints.list)
      setItems(data.items || [])
    } catch (e) {
      setError('Falha ao carregar produtos')
    } finally { setLoading(false) }
  }

  const fetchProduct = async (id) => {
    setLoading(true); setError(null)
    try {
      const { data } = await api.get(endpoints.one(id))
      setSelected({ ...data.item, attributes: data.attributes || [], images: data.images || [] })
    } catch (e) {
      setError('Produto não encontrado')
    } finally { setLoading(false) }
  }

  const createProduct = async (payload) => {
    setLoading(true); setError(null)
    try {
      const { data } = await api.post(endpoints.create, payload)
      await fetchProducts()
      return data.id
    } catch (e) {
      setError('Erro ao criar produto')
      throw e
    } finally { setLoading(false) }
  }

  const updateProduct = async (id, payload) => {
    setLoading(true); setError(null)
    try {
      await api.put(endpoints.update(id), payload)
      await fetchProducts()
      return id
    } catch (e) {
      setError('Erro ao atualizar produto')
      throw e
    } finally { setLoading(false) }
  }

  const deleteProduct = async (id) => {
    setLoading(true); setError(null)
    try {
      await api.delete(endpoints.delete(id))
      await fetchProducts()
    } catch (e) {
      setError('Erro ao deletar produto')
      throw e
    } finally { setLoading(false) }
  }

  const value = useMemo(() => ({
    items, selected, loading, error,
    fetchProducts, fetchProduct, createProduct, updateProduct, deleteProduct,
  }), [items, selected, loading, error])

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts deve ser usado dentro de ProductProvider')
  return ctx
}