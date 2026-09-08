import type { HTMLAttributes } from 'react'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'img-comparison-slider': HTMLAttributes<HTMLElement>
      'lottie-player': HTMLAttributes<HTMLElement> & {
        src?: string
        background?: string
        speed?: string
        loop?: boolean
        autoPlay?: boolean
      }
    }
  }
}

export {}
