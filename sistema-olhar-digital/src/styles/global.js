import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body { margin: 0; font-family: Inter, system-ui, Arial, sans-serif; background: ${({ theme }) => theme.colors.bg}; color: ${({ theme }) => theme.colors.text}; }
  a { color: inherit; text-decoration: none; }
  input, select, textarea, button { font-family: inherit; }
`