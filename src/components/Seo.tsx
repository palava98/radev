import { useEffect } from 'react'
import { siteConfig } from '../data/site'

type SeoProps = {
  title: string
  description: string
  path: string
  noindex?: boolean
  type?: 'website' | 'article'
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)

  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }

  element.setAttribute('href', href)
}

export function Seo({ title, description, path, noindex = false, type = 'website' }: SeoProps) {
  useEffect(() => {
    const canonicalUrl = `${siteConfig.url}${path === '/' ? '/' : path}`
    const imageUrl = `${siteConfig.url}/og-image.png`
    const robots = noindex ? 'noindex, nofollow' : 'index, follow'

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', robots)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', siteConfig.name)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:image:alt', `${siteConfig.name} — ${siteConfig.tagline}`)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)
    upsertLink('canonical', canonicalUrl)
  }, [description, noindex, path, title, type])

  return null
}
