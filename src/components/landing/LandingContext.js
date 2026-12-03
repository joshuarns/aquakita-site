import { createContext, use } from 'react'

/**
 * Shared state of a landing page: the product picked with a card's "Cotizar" button,
 * which pre-fills the lead forms of the page.
 */
export const LandingContext = createContext({ product: undefined, quote: () => {}, source: undefined })

export const useLanding = () => use(LandingContext)

/** Id of the closing form section; every "Contáctanos / Cotizar" button scrolls there. */
export const FORM_ANCHOR = 'cotizar'
