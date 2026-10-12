import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/** Original template filenames → the paths declared in App.tsx */
const htmlAliases: Record<string, string> = {
  'index.html': '/',
  'landing-medical.html': '/',
  'about-v2.html': '/about',
  'pricing.html': '/prices',
}

function toAppPath(href: string) {
  const url = new URL(href, window.location.origin)
  const file = url.pathname.split('/').pop() ?? ''
  if (htmlAliases[file]) return htmlAliases[file]
  return `${url.pathname}${url.search}${url.hash}`
}

function isInternalHref(href: string) {
  if (!href || href === '#') return false
  if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) {
    return false
  }
  if (href.startsWith('#')) return false
  try {
    const url = new URL(href, window.location.origin)
    return url.origin === window.location.origin
  } catch {
    return false
  }
}

/** Turns converted HTML <a href="….html"> clicks into React Router navigations. */
export function HtmlNavigation() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as HTMLElement | null)?.closest('a')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return
      if (anchor.dataset.bsToggle || anchor.dataset.bsDismiss) return
      const href = anchor.getAttribute('href')
      if (!href || !isInternalHref(href)) return
      event.preventDefault()
      navigate(toAppPath(href))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigate])

  return null
}
