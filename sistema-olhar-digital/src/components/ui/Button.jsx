import styled, { css } from 'styled-components'

export const Button = styled.button`
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: ${({ $size = 'md' }) => ($size === 'sm' ? '6px 10px' : '10px 14px')};
  border-radius: 8px; border: 1px solid transparent; cursor: pointer; text-decoration: none;
  font-weight: 600; transition: background-color .2s ease, border-color .2s ease, color .2s ease, box-shadow .2s ease;

  ${({ $variant = 'secondary', theme }) => {
    switch ($variant) {
      case 'primary':
        return css`
          background: ${theme.colors.primary}; color: #ffffff; border-color: ${theme.colors.primary};
          &:hover { filter: brightness(0.95); }
          &:active { filter: brightness(0.9); }
        `
      case 'danger':
        return css`
          background: ${theme.colors.danger}; color: #ffffff; border-color: ${theme.colors.danger};
          &:hover { filter: brightness(0.95); }
          &:active { filter: brightness(0.9); }
        `
      case 'ghost':
        return css`
          background: transparent; color: ${theme.colors.text}; border-color: ${theme.colors.border};
          &:hover { background: #f7f7f7; }
        `
      case 'secondary':
      default:
        return css`
          background: #f0f0f0; color: ${theme.colors.text}; border-color: ${theme.colors.border};
          &:hover { background: #e9e9e9; }
        `
    }
  }}

  &:disabled { opacity: 0.6; cursor: not-allowed; }
`

export const IconButton = styled(Button)`
  padding: ${({ $size = 'md' }) => ($size === 'sm' ? '6px' : '8px')};
  width: ${({ $size = 'md' }) => ($size === 'sm' ? '32px' : '36px')};
  height: ${({ $size = 'md' }) => ($size === 'sm' ? '32px' : '36px')};
`