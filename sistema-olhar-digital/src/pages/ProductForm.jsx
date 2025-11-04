import styled from 'styled-components'
import RichTextEditor from '../components/RichTextEditor'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { FiPackage, FiImage, FiList, FiTag } from 'react-icons/fi'
import { useProducts } from '../context/ProductContext'

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px; padding: 20px; max-width: 960px; margin: 0 auto;
  box-shadow: 0 10px 24px rgba(0,0,0,0.06);
`

const PageHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 12px;
`

const TitleWrap = styled.div`
  display: inline-flex; align-items: center; gap: 10px;
  h2 { margin: 0; color: ${({ theme }) => theme.colors.text}; }
  small { color: ${({ theme }) => theme.colors.muted}; }
`

const Section = styled.div`
  padding-top: 12px; margin-top: 12px; border-top: 1px dashed ${({ theme }) => theme.colors.border};
`

const Row = styled.div`
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  small { color: #64748b; }
  input, textarea { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 10px; transition: box-shadow .15s ease, border-color .15s ease; }
  input:focus, textarea:focus { outline: none; border-color: ${({ theme }) => theme.colors.primary}; box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2); background: #fff; }
`

const Actions = styled.div`
  display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap;
  button { padding: 10px 14px; border-radius: 8px; border: none; cursor: pointer; }
  button.save { background: ${({ theme }) => theme.colors.primary}; color: #052e12; font-weight: 600; }
  button.cancel { background: #0b1220; color: ${({ theme }) => theme.colors.text}; border: 1px solid ${({ theme }) => theme.colors.border}; }
`

const InlineField = styled.div`
  display: inline-flex; align-items: center; gap: 8px; margin-top: 8px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input[type="checkbox"] {
    width: 18px; height: 18px; margin: 0;
    accent-color: ${({ theme }) => theme.colors.primary };
  }
`

function AttrRow({ value, onChange, onRemove }) {
  return (
    <Row>
      <Field>
        <label>Atributo</label>
        <input value={value.name || ''} onChange={e => onChange({ ...value, name: e.target.value })} />
      </Field>
      <Field>
        <label>Valor</label>
        <input value={value.value || ''} onChange={e => onChange({ ...value, value: e.target.value })} />
      </Field>
      <div>
        <Button $size="sm" $variant="danger" onClick={onRemove}>Remover</Button>
      </div>
    </Row>
  )
}

function ImgRow({ value, onChange, onRemove }) {
  return (
    <Row>
      <Field>
        <label>URL da imagem</label>
        <input placeholder="https://..." value={value.image_url || ''} onChange={e => onChange({ ...value, image_url: e.target.value })} />
        {value.image_url ? (
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginTop:6 }}>
            <img src={value.image_url} alt="Prévia" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #e5e7eb' }} onError={(ev) => { ev.currentTarget.style.display = 'none' }} />
            <small>Pré-visualização automática quando a URL é válida.</small>
          </div>
        ) : <small>Adicione a URL completa da imagem.</small>}
      </Field>
      <Field>
        <label>Ordem</label>
        <input type="number" placeholder="0" value={value.sort_order ?? 0} onChange={e => onChange({ ...value, sort_order: Number(e.target.value) })} />
        <small>Define a posição de exibição.</small>
      </Field>
      <Field>
        <label>Principal</label>
        <input type="checkbox" checked={!!value.is_main} onChange={e => onChange({ ...value, is_main: e.target.checked ? 1 : 0 })} />
        <small>Marca a imagem destacada do produto.</small>
      </Field>
      <div>
        <Button $size="sm" $variant="danger" onClick={onRemove}>Remover</Button>
      </div>
    </Row>
  )
}

export default function ProductForm({ mode }) {
  const isCreate = mode === 'create'
  const { id } = useParams()
  const navigate = useNavigate()
  const { selected, fetchProduct, createProduct, updateProduct } = useProducts()

  const [form, setForm] = useState({ name: '', slug: '', price: '', stock: 0, active: 1, description: '' })
  const [attributes, setAttributes] = useState([])
  const [images, setImages] = useState([])

  useEffect(() => {
    if (!isCreate && id) {
      fetchProduct(id)
    }
  }, [id])

  useEffect(() => {
    if (!isCreate && selected) {
      setForm({
        name: selected.name || '',
        slug: selected.slug || '',
        price: selected.price || '',
        stock: selected.stock || 0,
        active: selected.active || 1,
        description: selected.description || '',
      })
      setAttributes(selected.attributes || [])
      setImages(selected.images || [])
    }
  }, [selected])

  const onSubmit = async (e) => {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock), attributes, images }
    if (isCreate) {
      const newId = await createProduct(payload)
      navigate(`/products/${newId}`)
    } else {
      await updateProduct(id, payload)
      navigate(`/products/${id}`)
    }
  }

  return (
    <Card>
      <PageHeader>
        <TitleWrap>
          <FiPackage />
          <div>
            <h2>{isCreate ? 'Novo Produto' : `Editar Produto #${id}`}</h2>
            <small>{isCreate ? 'Preencha os campos para cadastrar um novo produto.' : 'Atualize os dados do produto e salve as alterações.'}</small>
          </div>
        </TitleWrap>
        <div style={{ display:'flex', gap:8 }}>
          {!isCreate && <Button type="button" $variant="secondary" onClick={() => navigate(`/products/${id}`)}>Ver detalhes</Button>}
        </div>
      </PageHeader>
      <form onSubmit={onSubmit}>
        <Section>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:8 }}>
            <FiTag />
            <h3 style={{ margin:0 }}>Informações básicas</h3>
          </div>
          <Row>
          <Field>
            <label>Nome</label>
            <input placeholder="Ex.: Camiseta Olhar Digital" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          </Field>
          <Field>
            <label>Slug</label>
            <input placeholder="ex.: camiseta-olhar-digital" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} required />
            <small>Usado na URL do produto.</small>
          </Field>
        </Row>
        <Row>
          <Field>
            <label>Preço</label>
            <input type="number" step="0.01" placeholder="0,00" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
          </Field>
          <Field>
            <label>Estoque</label>
            <input type="number" placeholder="0" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
          </Field>
        </Row>
        </Section>

        <Section>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:8 }}>
            <FiImage />
            <h3 style={{ margin:0 }}>Imagens</h3>
          </div>
          {images.map((img, idx) => (
            <ImgRow key={idx} value={img} onChange={(val) => setImages(images.map((x, i) => i === idx ? val : x))} onRemove={() => setImages(images.filter((_, i) => i !== idx))} />
          ))}
          <Button type="button" $variant="secondary" $size="sm" onClick={() => setImages([...images, { image_url: '', sort_order: 0, is_main: 0 }])}>+ Adicionar imagem</Button>
        </Section>

        <Section>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:8 }}>
            <FiList />
            <h3 style={{ margin:0 }}>Descrição</h3>
          </div>
          <Row style={{ gridTemplateColumns: '1fr', alignItems: 'start' }}>
          <Field style={{ width: '100%' }}>
            <label>Descrição</label>
            <RichTextEditor value={form.description || ''} onChange={(html) => setForm({ ...form, description: html })} />
            <small>Use o editor acima para formatar o texto conforme necessário.</small>
          </Field>
          <InlineField>
            <label htmlFor="product-active">Ativo</label>
            <input id="product-active" type="checkbox" checked={!!form.active} onChange={e => setForm({ ...form, active: e.target.checked ? 1 : 0 })} />
          </InlineField>
          </Row>
        </Section>

        <Section>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:8 }}>
            <FiList />
            <h3 style={{ margin:0 }}>Atributos</h3>
          </div>
        {attributes.map((a, idx) => (
          <AttrRow key={idx} value={a} onChange={(val) => setAttributes(attributes.map((x, i) => i === idx ? val : x))} onRemove={() => setAttributes(attributes.filter((_, i) => i !== idx))} />
        ))}
        <Button type="button" $variant="secondary" $size="sm" onClick={() => setAttributes([...attributes, { name: '', value: '' }])}>+ Adicionar atributo</Button>
        </Section>
        <Actions>
          <Button type="submit" $variant="primary">Salvar</Button>
          <Button type="button" $variant="secondary" onClick={() => navigate('/products')}>Cancelar</Button>
        </Actions>
      </form>
    </Card>
  )
}