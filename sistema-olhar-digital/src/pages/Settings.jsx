import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { Button } from '../components/ui/Button'

const Page = styled.div`
  display: flex; flex-direction: column; gap: 16px;
`

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 980px; box-shadow: 0 10px 20px rgba(0,0,0,0.04);
`

const Row = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

const PreviewBox = styled.div`
  display: flex; align-items: center; justify-content: center; border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px;
  background: #ffffff; min-height: 120px; overflow: hidden;
`

const Hint = styled.small`
  color: ${({ theme }) => theme.colors.muted };
`

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

function applyFavicon(href) {
  if (!href) return
  let link = document.querySelector('link[rel="icon"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'icon')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export default function Settings() {
  const [logoUrl, setLogoUrl] = useState('')
  const [faviconUrl, setFaviconUrl] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const savedLogo = localStorage.getItem('app.logoUrl') || ''
    const savedFav = localStorage.getItem('app.faviconUrl') || ''
    setLogoUrl(savedLogo)
    setFaviconUrl(savedFav)
    if (savedFav) applyFavicon(savedFav)
  }, [])

  const onLogoFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await fileToDataUrl(file)
    setLogoUrl(url)
  }

  const onFaviconFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = await fileToDataUrl(file)
    setFaviconUrl(url)
  }

  const save = async () => {
    setSaving(true)
    try {
      localStorage.setItem('app.logoUrl', logoUrl || '')
      localStorage.setItem('app.faviconUrl', faviconUrl || '')
      if (faviconUrl) applyFavicon(faviconUrl)
      window.dispatchEvent(new CustomEvent('app:settings-updated', { detail: { logoUrl, faviconUrl } }))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Page>
      <h1 style={{ margin: 0 }}>Configurações</h1>
      <Card>
        <h3 style={{ margin: '0 0 12px 0', color: '#64748b' }}>Identidade visual</h3>
        <Row>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Field>
              <label>Logo do Sidebar (URL)</label>
              <input placeholder="https://..." value={logoUrl} onChange={e => setLogoUrl(e.target.value)} />
              <input type="file" accept="image/*" onChange={onLogoFile} />
              <Hint>Você pode informar uma URL ou escolher um arquivo.</Hint>
            </Field>
            <PreviewBox>
              {logoUrl ? (
                <img src={logoUrl} alt="Logo preview" style={{ maxWidth: '100%', maxHeight: 100, objectFit: 'contain' }} />
              ) : (
                <span style={{ color: '#64748b' }}>Sem logo</span>
              )}
            </PreviewBox>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Field>
              <label>Favicon (URL)</label>
              <input placeholder="https://..." value={faviconUrl} onChange={e => setFaviconUrl(e.target.value)} />
              <input type="file" accept="image/*" onChange={onFaviconFile} />
              <Hint>Use uma imagem quadrada. PNG funciona bem.</Hint>
            </Field>
            <PreviewBox>
              {faviconUrl ? (
                <img src={faviconUrl} alt="Favicon preview" style={{ width: 64, height: 64, objectFit: 'contain' }} />
              ) : (
                <span style={{ color: '#64748b' }}>Sem favicon</span>
              )}
            </PreviewBox>
          </div>
        </Row>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
          <Button $variant="secondary" onClick={() => { setLogoUrl(''); setFaviconUrl('') }}>Limpar</Button>
          <Button $variant="primary" onClick={save} disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</Button>
        </div>
      </Card>
    </Page>
  )
}