declare module 'swiper/bundle' {
  import Swiper from 'swiper'
  export default Swiper
  export * from 'swiper'
}

declare module 'smooth-scroll/dist/smooth-scroll.polyfills' {
  export default class SmoothScroll {
    constructor(
      selector: string | NodeList | Element[],
      options?: Record<string, unknown>,
    )
    destroy(): void
  }
}

declare module 'parallax-js' {
  export default class Parallax {
    constructor(element: Element, options?: Record<string, unknown>)
    destroy(): void
  }
}
