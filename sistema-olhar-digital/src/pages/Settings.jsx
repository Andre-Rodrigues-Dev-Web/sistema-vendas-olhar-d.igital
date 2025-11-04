import { useEffect, useState } from 'react'
import { Button } from '../components/ui/Button'
import { Page, Card, Row, Field, PreviewBox, Hint, Column, SectionTitle, Title, ActionsBar } from './Settings.styles'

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
      <Title>Configurações</Title>
      <Card>
        <SectionTitle>Identidade visual</SectionTitle>
        <Row>
          <Column>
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
          </Column>

          <Column>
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
          </Column>
        </Row>
        <ActionsBar>
          <Button $variant="secondary" onClick={() => { setLogoUrl(''); setFaviconUrl('') }}>Limpar</Button>
          <Button $variant="primary" onClick={save} disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</Button>
        </ActionsBar>
      </Card>
    </Page>
  )
}