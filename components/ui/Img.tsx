/** Static image helpers. Images are pre-optimised WebP (640/1200/2400) copied from the approved design. */
export const svcSrc = (img: string) => `/images/services/${img}.webp`
export const svcSet = (img: string) => `/images/services/${img}-640.webp 640w, /images/services/${img}.webp 1200w`
export const site = (f: string) => `/images/site/${f}`
export const CREST = '/images/brand/crest.webp'
