async function request(path, options) {
  const response = await fetch(`/api/products${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.message || 'Não foi possível concluir a solicitação.')
  }

  return response.status === 204 ? null : response.json()
}

export const productsApi = {
  list: () => request(''),
  create: (product) =>
    request('', { method: 'POST', body: JSON.stringify(product) }),
  update: (id, product) =>
    request(`/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    }),
  remove: (id) =>
    request(`/${encodeURIComponent(id)}`, { method: 'DELETE' }),
}
