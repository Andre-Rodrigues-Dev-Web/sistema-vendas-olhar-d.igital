import { useEffect, useRef, useState } from 'react'
import { Button, IconButton } from './ui/Button'
import { 
  FiBold, FiItalic, FiUnderline,
  FiAlignLeft, FiAlignCenter, FiAlignRight, FiAlignJustify,
  FiLink, FiImage, FiVideo, FiType, FiDroplet, FiList,
} from 'react-icons/fi'
import { MdFormatListNumbered } from 'react-icons/md'

export default function RichTextEditor({ value = '', onChange }) {
  const editorRef = useRef(null)
  const [abnt, setAbnt] = useState(false)
  const [color, setColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#ffff00')
  const [fontSize, setFontSize] = useState('16px')
  const [fontFamily, setFontFamily] = useState('Inter, Arial, sans-serif')
  const [blockType, setBlockType] = useState('p')

  useEffect(() => {
    if (!editorRef.current) return
    const current = editorRef.current.innerHTML
    const next = value || ''
    // Só atualiza o conteúdo quando for diferente do atual,
    // evitando resetar a seleção/caret durante a digitação.
    if (current !== next) {
      editorRef.current.innerHTML = next
    }
  }, [value])

  useEffect(() => {
    try { document.execCommand('styleWithCSS', false, true) } catch {}
  }, [])

  const emitChange = () => {
    if (!editorRef.current) return
    const html = editorRef.current.innerHTML
    onChange && onChange(html)
  }

  const applyCommand = (cmd, val = null) => {
    document.execCommand(cmd, false, val)
    emitChange()
  }

  const applyFormatBlock = (block) => {
    document.execCommand('formatBlock', false, block)
    setBlockType(block)
    emitChange()
  }

  const applyFontSize = (sizePx) => {
    const sel = window.getSelection()
    if (!sel || sel.rangeCount === 0) return
    const range = sel.getRangeAt(0)
    const span = document.createElement('span')
    span.style.fontSize = sizePx
    span.appendChild(range.extractContents())
    range.insertNode(span)
    setFontSize(sizePx)
    emitChange()
  }

  const applyFontFamily = (family) => {
    const sel = window.getSelection()
    if (!sel || sel.rangeCount === 0) return
    const range = sel.getRangeAt(0)
    const span = document.createElement('span')
    span.style.fontFamily = family
    span.appendChild(range.extractContents())
    range.insertNode(span)
    setFontFamily(family)
    emitChange()
  }

  const insertLink = () => {
    const url = window.prompt('URL do link:')
    if (url) { applyCommand('createLink', url) }
  }

  const insertImage = () => {
    const url = window.prompt('URL da imagem:')
    if (url) { applyCommand('insertImage', url) }
  }

  const insertVideo = () => {
    const url = window.prompt('URL do vídeo (YouTube, etc.):')
    if (!url) return
    let embed = ''
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      let vid = ''
      if (url.includes('youtu.be/')) { vid = url.split('youtu.be/')[1].split('?')[0] }
      else {
        const params = new URL(url).searchParams
        vid = params.get('v') || ''
      }
      embed = `<iframe width="560" height="315" src="https://www.youtube.com/embed/${vid}" title="YouTube video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
    } else {
      embed = `<video controls src="${url}" style="max-width:100%"></video>`
    }
    document.execCommand('insertHTML', false, embed)
    emitChange()
  }

  const applyColor = (hex) => {
    document.execCommand('foreColor', false, hex)
    setColor(hex)
    emitChange()
  }

  const applyHighlight = (hex) => {
    try { document.execCommand('hiliteColor', false, hex) }
    catch { document.execCommand('backColor', false, hex) }
    setBgColor(hex)
    emitChange()
  }

  const toggleABNT = () => {
    if (!editorRef.current) return
    setAbnt(v => !v)
    // Aplica estilo ABNT ao conteúdo inteiro
    const wrapStyle = 'font-family: "Times New Roman", serif; font-size: 12pt; line-height: 1.5; text-align: justify;'
    if (!abnt) {
      editorRef.current.innerHTML = `<div style="${wrapStyle}">${editorRef.current.innerHTML}</div>`
    } else {
      // Remove a camada externa se corresponder ao estilo ABNT
      const div = editorRef.current.querySelector('div')
      if (div && div.getAttribute('style') && div.getAttribute('style').includes('Times New Roman')) {
        editorRef.current.innerHTML = div.innerHTML
      }
    }
    emitChange()
  }

  const clearFormatting = () => {
    document.execCommand('removeFormat')
    emitChange()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 8, padding: 8 }}>
        <IconButton type="button" $variant="ghost" $size="sm" title="Negrito" aria-label="Negrito" onClick={() => applyCommand('bold')}><FiBold /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Itálico" aria-label="Itálico" onClick={() => applyCommand('italic')}><FiItalic /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Sublinhar" aria-label="Sublinhar" onClick={() => applyCommand('underline')}><FiUnderline /></IconButton>
        <select value={blockType} onChange={e => applyFormatBlock(e.target.value)} style={{ height: 32, padding: '6px 10px', border: '1px solid #e5e7eb', borderRadius: 8 }}>
          <option value="p">Parágrafo</option>
          <option value="h1">Título 1</option>
          <option value="h2">Título 2</option>
          <option value="h3">Título 3</option>
        </select>
        <div style={{ width: 1, height: 32, background: '#e5e7eb' }} />
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <FiType title="Tamanho da fonte" />
          <select value={fontSize} onChange={e => applyFontSize(e.target.value)} style={{ height: 32, padding: '6px 10px', border: '1px solid #e5e7eb', borderRadius: 8 }}>
          <option value="12px">12px</option>
          <option value="14px">14px</option>
          <option value="16px">16px</option>
          <option value="18px">18px</option>
          <option value="24px">24px</option>
          </select>
        </div>
        <select value={fontFamily} onChange={e => applyFontFamily(e.target.value)} style={{ height: 32, padding: '6px 10px', border: '1px solid #e5e7eb', borderRadius: 8 }} title="Família da fonte">
          <option value="Inter, Arial, sans-serif">Inter</option>
          <option value="Times New Roman, serif">Times New Roman</option>
          <option value="Arial, sans-serif">Arial</option>
          <option value="Georgia, serif">Georgia</option>
        </select>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }} title="Cor do texto">
          <FiDroplet />
          <input type="color" value={color} onChange={e => applyColor(e.target.value)} style={{ width: 32, height: 32, padding: 0, border: '1px solid #e5e7eb', borderRadius: 6, background: '#fff' }} />
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }} title="Cor de destaque">
          <FiDroplet style={{ color: '#f59e0b' }} />
          <input type="color" value={bgColor} onChange={e => applyHighlight(e.target.value)} style={{ width: 32, height: 32, padding: 0, border: '1px solid #e5e7eb', borderRadius: 6, background: '#fff' }} />
        </label>
        <div style={{ width: 1, height: 32, background: '#e5e7eb' }} />
        <IconButton type="button" $variant="ghost" $size="sm" title="Lista" aria-label="Lista" onClick={() => applyCommand('insertUnorderedList')}><FiList /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Lista numerada" aria-label="Lista numerada" onClick={() => applyCommand('insertOrderedList')}><MdFormatListNumbered /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Alinhar à esquerda" aria-label="Alinhar à esquerda" onClick={() => applyCommand('justifyLeft')}><FiAlignLeft /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Centralizar" aria-label="Centralizar" onClick={() => applyCommand('justifyCenter')}><FiAlignCenter /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Alinhar à direita" aria-label="Alinhar à direita" onClick={() => applyCommand('justifyRight')}><FiAlignRight /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Justificar" aria-label="Justificar" onClick={() => applyCommand('justifyFull')}><FiAlignJustify /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Inserir link" aria-label="Inserir link" onClick={insertLink}><FiLink /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Inserir imagem" aria-label="Inserir imagem" onClick={insertImage}><FiImage /></IconButton>
        <IconButton type="button" $variant="ghost" $size="sm" title="Inserir vídeo" aria-label="Inserir vídeo" onClick={insertVideo}><FiVideo /></IconButton>
        <Button type="button" $variant="secondary" $size="sm" title="Limpar formatação" aria-label="Limpar formatação" onClick={clearFormatting}>Limpar</Button>
        <Button type="button" $variant={abnt ? 'primary' : 'secondary'} $size="sm" title="Formato ABNT" aria-label="Formato ABNT" onClick={toggleABNT}>ABNT</Button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        onInput={emitChange}
        style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, minHeight: 240, padding: 12, width: '100%', resize: 'vertical', overflow: 'auto' }}
      />
    </div>
  )
}