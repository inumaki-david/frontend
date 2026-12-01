import { useEffect, useState } from 'react'

const emptyProduct = {
  name: '',
  category: 'Casa',
  price: '',
  description: '',
  image: '',
  featured: false,
  onSale: false,
  inStock: true,
  discount: 0,
}

function ProductForm({ editingProduct, onCancel, onSave }) {
  const [form, setForm] = useState(emptyProduct)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    setForm(editingProduct ? { ...emptyProduct, ...editingProduct } : emptyProduct)
    setErrors({})
    setSubmitError('')
  }, [editingProduct])

  function updateField(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Informe o nome do produto.'
    if (!form.category) nextErrors.category = 'Selecione uma categoria.'
    if (!Number.isFinite(Number(form.price)) || Number(form.price) <= 0) {
      nextErrors.price = 'O preço deve ser maior que zero.'
    }
    if (!form.description.trim()) nextErrors.description = 'Escreva uma breve descrição.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setSaving(true)
    setSubmitError('')
    try {
      await onSave({
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        discount: form.onSale ? Number(form.discount) : 0,
        image:
          form.image.trim() ||
          'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85',
      })
      setForm(emptyProduct)
      setErrors({})
      onCancel()
    } catch (error) {
      setSubmitError(error.message)
    } finally {
      setSaving(false)
    }
  }

  function handleClear() {
    setForm(emptyProduct)
    setErrors({})
    setSubmitError('')
    onCancel()
  }

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingProduct ? 'Atualize o catálogo' : 'Sua vitrine'}</p>
          <h2>{editingProduct ? 'Editar produto' : 'Adicionar produto'}</h2>
        </div>
        {editingProduct && (
          <button className="text-button" type="button" onClick={handleClear}>Cancelar edição</button>
        )}
      </div>
      <div className="form-grid">
        <label className="field field-wide">
          <span>Nome do produto</span>
          <input name="name" value={form.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} placeholder="Ex.: Caneca de cerâmica" />
          {errors.name && <span id="name-error" className="field-error">{errors.name}</span>}
        </label>
        <label className="field">
          <span>Categoria</span>
          <select name="category" value={form.category} onChange={updateField} aria-invalid={Boolean(errors.category)}>
            <option>Casa</option>
            <option>Eletrônicos</option>
            <option>Roupas</option>
            <option>Acessórios</option>
          </select>
          {errors.category && <span className="field-error">{errors.category}</span>}
        </label>
        <label className="field">
          <span>Preço (R$)</span>
          <input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={updateField} aria-invalid={Boolean(errors.price)} placeholder="0,00" />
          {errors.price && <span className="field-error">{errors.price}</span>}
        </label>
        <label className="field field-wide">
          <span>Descrição</span>
          <textarea name="description" rows="3" value={form.description} onChange={updateField} aria-invalid={Boolean(errors.description)} placeholder="O que torna este produto especial?" />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </label>
        <label className="field field-wide">
          <span>URL da imagem <small>(opcional)</small></span>
          <input name="image" type="url" value={form.image} onChange={updateField} placeholder="https://..." />
        </label>
        <label className="field">
          <span>Desconto (%)</span>
          <input name="discount" type="number" min="0" max="90" value={form.discount} onChange={updateField} disabled={!form.onSale} />
        </label>
        <div className="checkbox-group" aria-label="Opções do produto">
          <label><input name="featured" type="checkbox" checked={form.featured} onChange={updateField} /> Em destaque</label>
          <label><input name="onSale" type="checkbox" checked={form.onSale} onChange={updateField} /> Em oferta</label>
          <label><input name="inStock" type="checkbox" checked={form.inStock} onChange={updateField} /> Em estoque</label>
        </div>
      </div>
      {submitError && <p className="form-error" role="alert">{submitError}</p>}
      <div className="form-actions">
        <button className="button button-dark" type="submit" disabled={saving}>
          {saving ? 'Salvando...' : editingProduct ? 'Salvar alterações' : 'Cadastrar produto'}
        </button>
        <button className="button button-quiet" type="button" onClick={handleClear}>Limpar</button>
      </div>
    </form>
  )
}

export default ProductForm
