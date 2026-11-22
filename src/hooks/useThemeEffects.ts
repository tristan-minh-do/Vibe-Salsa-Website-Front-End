import { useEffect, type RefObject } from 'react'
import { Popover, Toast, Tooltip } from 'bootstrap'
import Cleave from 'cleave.js'
import imagesLoaded from 'imagesloaded'
import lightGallery from 'lightgallery'
import lgFullscreen from 'lightgallery/plugins/fullscreen'
import lgThumbnail from 'lightgallery/plugins/thumbnail'
import lgVideo from 'lightgallery/plugins/video'
import lgZoom from 'lightgallery/plugins/zoom'
import noUiSlider from 'nouislider'
import Parallax from 'parallax-js'
import Rellax from 'rellax'
import Shuffle from 'shufflejs'
import SmoothScroll from 'smooth-scroll/dist/smooth-scroll.polyfills'
import Swiper from 'swiper/bundle'

import 'lightgallery/css/lightgallery.css'
import 'lightgallery/css/lg-zoom.css'
import 'lightgallery/css/lg-fullscreen.css'
import 'lightgallery/css/lg-thumbnail.css'
import 'lightgallery/css/lg-video.css'
import 'nouislider/dist/nouislider.css'

type LightGalleryInstance = { destroy: (soft?: boolean) => void }

const videoLightboxOptions = {
  licenseKey: 'D4194FDD-48924833-A54AECA3-D6F8E646',
  download: false,
  youtubePlayerParams: {
    modestbranding: 1,
    showinfo: 0,
    rel: 0,
  },
  vimeoPlayerParams: {
    byline: 0,
    portrait: 0,
    color: '6366f1',
  },
}

function qsAll<T extends Element>(root: ParentNode, selector: string) {
  return Array.from(root.querySelectorAll<T>(selector))
}

function getStoredTheme() {
  return localStorage.getItem('theme')
}

function setStoredTheme(theme: string) {
  localStorage.setItem('theme', theme)
}

function getPreferredTheme() {
  return getStoredTheme() || 'light'
}

function setDocumentTheme(theme: string) {
  if (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-bs-theme', 'dark')
    return
  }
  document.documentElement.setAttribute('data-bs-theme', theme)
}

export function getCart() {
  var cartItems = JSON.parse(localStorage.getItem("cart") || "[]")
  return cartItems
}

export function applyStoredTheme() {
  const theme = getPreferredTheme()
  setDocumentTheme(theme)
  return theme
}

export function useThemeEffects(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const cleanups: Array<() => void> = []

    const preferredTheme = applyStoredTheme()
    for (const toggle of qsAll<HTMLElement>(root, '[data-bs-toggle="mode"]')) {
      const checkbox = toggle.querySelector<HTMLInputElement>('input[type="checkbox"]')
      if (!checkbox) continue
      checkbox.checked = preferredTheme === 'dark'
      const onClick = () => {
        const theme = checkbox.checked ? 'dark' : 'light'
        setStoredTheme(theme)
        setDocumentTheme(theme)
      }
      toggle.addEventListener('click', onClick)
      cleanups.push(() => toggle.removeEventListener('click', onClick))
    }

    const navbar = root.querySelector<HTMLElement>('.navbar-sticky')
    if (navbar) {
      const scrollOffset = 500
      const navbarH = navbar.offsetHeight
      const isAbsolute = navbar.classList.contains('position-absolute')
      const onScroll = () => {
        if (window.pageYOffset > scrollOffset) {
          if (!isAbsolute) document.body.style.paddingTop = `${navbarH}px`
          navbar.classList.add('navbar-stuck')
        } else {
          if (!isAbsolute) document.body.style.paddingTop = ''
          navbar.classList.remove('navbar-stuck')
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll)
        document.body.style.paddingTop = ''
        navbar.classList.remove('navbar-stuck')
      })
    }

    const scrollTop = root.querySelector<HTMLElement>('.btn-scroll-top')
    if (scrollTop) {
      const onScroll = () => {
        scrollTop.classList.toggle('show', window.pageYOffset > 600)
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll)
        scrollTop.classList.remove('show')
      })
    }

    const scrollLinks = qsAll(root, '[data-scroll]')
    if (scrollLinks.length) {
      const smooth = new SmoothScroll(scrollLinks, {
        speed: 800,
        speedAsDuration: true,
        offset: (_anchor: Element, toggle: HTMLElement) =>
          Number(toggle.dataset.scrollOffset) || 40,
        header: '[data-scroll-header]',
        updateURL: false,
      })
      cleanups.push(() => smooth.destroy())
    }

    for (const wrap of qsAll(root, '.password-toggle')) {
      const passInput = wrap.querySelector<HTMLInputElement>('.form-control')
      const passToggle = wrap.querySelector<HTMLElement>('.password-toggle-btn')
      if (!passInput || !passToggle) continue
      const onClick = (e: Event) => {
        const target = e.target as HTMLInputElement
        if (target.type !== 'checkbox') return
        passInput.type = target.checked ? 'text' : 'password'
      }
      passToggle.addEventListener('click', onClick)
      cleanups.push(() => passToggle.removeEventListener('click', onClick))
    }

    const rellaxEl = root.querySelector('.rellax')
    if (rellaxEl) {
      const rellax = new Rellax('.rellax', { horizontal: true })
      cleanups.push(() => rellax.destroy())
    }

    for (const el of qsAll(root, '.parallax')) {
      const instance = new Parallax(el)
      cleanups.push(() => instance.destroy())
    }

    for (const el of qsAll<HTMLElement>(root, '.swiper')) {
      const userOptions = el.dataset.swiperOptions
        ? (JSON.parse(el.dataset.swiperOptions) as Record<string, unknown>)
        : {}
      let pagerOptions: Record<string, unknown> = {}
      if (userOptions.pager) {
        pagerOptions = {
          pagination: {
            el: '.pagination .list-unstyled',
            clickable: true,
            bulletActiveClass: 'active',
            bulletClass: 'page-item',
            renderBullet(index: number, className: string) {
              return `<li class="${className}"><a href="#" class="page-link btn-icon btn-sm">${index + 1}</a></li>`
            },
          },
        }
      }
      const swiper = new Swiper(el, {
        ...userOptions,
        ...pagerOptions,
      })
      const parentModal = el.closest('.modal')
      if (parentModal) {
        const onShown = () => swiper.update()
        parentModal.addEventListener('shown.bs.modal', onShown)
        cleanups.push(() => parentModal.removeEventListener('shown.bs.modal', onShown))
      }
      if (userOptions.tabs) {
        swiper.on('activeIndexChange', (instance: Swiper) => {
          const targetTab = document.querySelector(
            instance.slides[instance.activeIndex]?.dataset.swiperTab ?? '',
          )
          const previousTab = document.querySelector(
            instance.slides[instance.previousIndex]?.dataset.swiperTab ?? '',
          )
          previousTab?.classList.remove('active')
          targetTab?.classList.add('active')
        })
      }
      cleanups.push(() => swiper.destroy(true, true))
    }

    for (const gallery of qsAll<HTMLElement>(root, '.gallery')) {
      const plugins = [
        lgZoom,
        lgFullscreen,
        ...(gallery.dataset.video ? [lgVideo] : []),
        ...(gallery.dataset.thumbnails ? [lgThumbnail] : []),
      ]
      const instance = lightGallery(gallery, {
        selector: '.gallery-item',
        plugins,
        ...videoLightboxOptions,
        autoplayVideoOnSlide: true,
        zoomFromOrigin: false,
      }) as LightGalleryInstance
      cleanups.push(() => instance.destroy())
    }

    for (const widget of qsAll<HTMLElement>(root, '.range-slider')) {
      const slider = widget.querySelector<HTMLElement>('.range-slider-ui')
      if (!slider) continue
      const valueMinInput = widget.querySelector<HTMLInputElement>(
        '.range-slider-value-min',
      )
      const valueMaxInput = widget.querySelector<HTMLInputElement>(
        '.range-slider-value-max',
      )
      const dataStartMin = parseInt(widget.dataset.startMin ?? '0', 10)
      const dataStartMax = parseInt(widget.dataset.startMax ?? '', 10)
      const prefix = widget.dataset.tooltipPrefix ?? ''
      const suffix = widget.dataset.tooltipSuffix ?? ''
      noUiSlider.create(slider, {
        start: Number.isNaN(dataStartMax)
          ? [dataStartMin]
          : [dataStartMin, dataStartMax],
        connect: Number.isNaN(dataStartMax) ? 'lower' : true,
        step: parseInt(widget.dataset.step ?? '1', 10),
        pips: widget.dataset.pips
          ? ({ mode: 'count', values: 5 } as import('nouislider').Options['pips'])
          : undefined,
        tooltips: widget.dataset.tooltips
          ? widget.dataset.tooltips === 'true'
          : true,
        range: {
          min: parseInt(widget.dataset.min ?? '0', 10),
          max: parseInt(widget.dataset.max ?? '100', 10),
        },
        format: {
          to: (value) => prefix + parseInt(String(value), 10) + suffix,
          from: (value) => Number(value),
        },
      })
      const api = (
        slider as HTMLElement & { noUiSlider?: import('nouislider').API }
      ).noUiSlider
      if (!api) continue
      api.on('update', (values: (string | number)[], handle: number) => {
        const value = String(values[handle]).replace(/\D/g, '')
        if (handle) {
          if (valueMaxInput) valueMaxInput.value = String(Math.round(Number(value)))
        } else if (valueMinInput) {
          valueMinInput.value = String(Math.round(Number(value)))
        }
      })
      const onMin = function (this: HTMLInputElement) {
        api.set([this.value, null])
      }
      const onMax = function (this: HTMLInputElement) {
        api.set([null, this.value])
      }
      valueMinInput?.addEventListener('change', onMin)
      valueMaxInput?.addEventListener('change', onMax)
      cleanups.push(() => {
        valueMinInput?.removeEventListener('change', onMin)
        valueMaxInput?.removeEventListener('change', onMax)
        api.destroy()
      })
    }

    for (const form of qsAll<HTMLFormElement>(root, '.needs-validation')) {
      const onSubmit = (e: Event) => {
        if (!form.checkValidity()) {
          e.preventDefault()
          e.stopPropagation()
        }
        form.classList.add('was-validated')
      }
      form.addEventListener('submit', onSubmit)
      cleanups.push(() => form.removeEventListener('submit', onSubmit))
    }

    for (const input of qsAll<HTMLElement>(root, '[data-format]')) {
      const options = input.dataset.format
        ? (JSON.parse(input.dataset.format) as Record<string, unknown>)
        : {}
      const cardIcon = input.parentElement?.querySelector('.credit-card-icon')
      const formatter = new Cleave(input, {
        ...options,
        ...(cardIcon
          ? {
              onCreditCardTypeChanged: (type: string) => {
                cardIcon.className = `credit-card-icon ${type}`
              },
            }
          : {}),
      })
      cleanups.push(() => formatter.destroy())
    }

    const tooltips = qsAll(root, '[data-bs-toggle="tooltip"]').map(
      (el) => new Tooltip(el, { trigger: 'hover' }),
    )
    cleanups.push(() => tooltips.forEach((t) => t.dispose()))

    const popovers = qsAll(root, '[data-bs-toggle="popover"]').map(
      (el) => new Popover(el),
    )
    cleanups.push(() => popovers.forEach((p) => p.dispose()))

    const toasts = qsAll(root, '.toast').map((el) => new Toast(el))
    cleanups.push(() => toasts.forEach((t) => t.dispose()))

    for (const button of qsAll<HTMLElement>(root, '[data-bs-toggle="video"]')) {
      const instance = lightGallery(button, {
        selector: 'this',
        plugins: [lgVideo],
        ...videoLightboxOptions,
      }) as LightGalleryInstance
      cleanups.push(() => instance.destroy())
    }

    for (const wrapper of qsAll(root, '.price-switch-wrapper')) {
      const switcher = wrapper.querySelector('[data-bs-toggle="price"]')
      if (!switcher) continue
      const onChange = (e: Event) => {
        const checkbox = (e.currentTarget as HTMLElement).querySelector<HTMLInputElement>(
          'input[type="checkbox"]',
        )
        const monthly = wrapper.querySelectorAll('[data-monthly-price]')
        const annual = wrapper.querySelectorAll('[data-annual-price]')
        monthly.forEach((el) =>
          el.classList.toggle('d-none', Boolean(checkbox?.checked)),
        )
        annual.forEach((el) =>
          el.classList.toggle('d-none', !checkbox?.checked),
        )
      }
      switcher.addEventListener('change', onChange)
      cleanups.push(() => switcher.removeEventListener('change', onChange))
    }

    for (const grid of qsAll<HTMLElement>(root, '.masonry-grid')) {
      const masonry = new Shuffle(grid, {
        itemSelector: '.masonry-grid-item',
        sizer: '.masonry-grid-item',
      })
      imagesLoaded(grid).on('progress', () => masonry.layout())
      const filtersWrap = grid.closest('.masonry-filterable')
      const filters = filtersWrap
        ? Array.from(
            filtersWrap.querySelectorAll<HTMLElement>(
              '.masonry-filters [data-group]',
            ),
          )
        : []
      const onFilterClick = (e: Event) => {
        e.preventDefault()
        const current = filtersWrap?.querySelector('.masonry-filters .active')
        current?.classList.remove('active')
        const target = e.currentTarget as HTMLElement
        target.classList.add('active')
        masonry.filter(target.dataset.group ?? Shuffle.ALL_ITEMS)
      }
      filters.forEach((filter) => filter.addEventListener('click', onFilterClick))
      cleanups.push(() => {
        filters.forEach((filter) =>
          filter.removeEventListener('click', onFilterClick),
        )
        masonry.destroy()
      })
    }

    for (const form of qsAll<HTMLFormElement>(root, '.subscription-form')) {
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')
      const input = form.querySelector<HTMLInputElement>('.form-control')
      const antispam = form.querySelector<HTMLInputElement>(
        '.subscription-form-antispam',
      )
      const status = form.querySelector<HTMLElement>('.subscription-status')
      if (!button || !input || !status) continue
      const buttonText = button.innerHTML
      const onSubmit = (e: Event) => {
        e.preventDefault()
        if (antispam?.value) return
        button.innerHTML = 'Sending...'
        const url = form.action.replace('/post?', '/post-json?')
        const data = `&${input.name}=${encodeURIComponent(input.value)}`
        const script = document.createElement('script')
        const callback = `mcCallback_${Date.now()}`
        script.src = `${url}&c=${callback}${data}`
        const timerIds: number[] = []
        ;(window as unknown as Record<string, unknown>)[callback] = (response: {
          result: string
          msg: string
        }) => {
          delete (window as unknown as Record<string, unknown>)[callback]
          script.remove()
          button.innerHTML = buttonText
          if (response.result === 'success') {
            input.classList.remove('is-invalid')
            input.classList.add('is-valid')
            status.classList.remove('status-error')
            status.classList.add('status-success')
            status.innerHTML = response.msg
            timerIds.push(
              window.setTimeout(() => {
                input.classList.remove('is-valid')
                status.innerHTML = ''
                status.classList.remove('status-success')
              }, 6000),
            )
          } else {
            input.classList.remove('is-valid')
            input.classList.add('is-invalid')
            status.classList.remove('status-success')
            status.classList.add('status-error')
            status.innerHTML = response.msg.substring(4)
            timerIds.push(
              window.setTimeout(() => {
                input.classList.remove('is-invalid')
                status.innerHTML = ''
                status.classList.remove('status-error')
              }, 6000),
            )
          }
        }
        document.body.appendChild(script)
        cleanups.push(() => {
          timerIds.forEach(clearTimeout)
          script.remove()
          delete (window as unknown as Record<string, unknown>)[callback]
        })
      }
      form.addEventListener('submit', onSubmit)
      cleanups.push(() => form.removeEventListener('submit', onSubmit))
    }

    for (const container of qsAll(root, '.animation-on-hover')) {
      const playForward = () => {
        container.querySelectorAll('lottie-player').forEach((player) => {
          const el = player as HTMLElement & {
            setDirection: (n: number) => void
            play: () => void
          }
          el.setDirection?.(1)
          el.play?.()
        })
      }
      const playReverse = () => {
        container.querySelectorAll('lottie-player').forEach((player) => {
          const el = player as HTMLElement & {
            setDirection: (n: number) => void
            play: () => void
          }
          el.setDirection?.(-1)
          el.play?.()
        })
      }
      container.addEventListener('mouseover', playForward)
      container.addEventListener('mouseleave', playReverse)
      cleanups.push(() => {
        container.removeEventListener('mouseover', playForward)
        container.removeEventListener('mouseleave', playReverse)
      })
    }

    for (const playerContainer of qsAll<HTMLElement>(root, '.audio-player')) {
      const audio = playerContainer.querySelector('audio')
      const playButton = playerContainer.querySelector<HTMLElement>(
        '.ap-play-button',
      )
      const seekSlider = playerContainer.querySelector<HTMLInputElement>(
        '.ap-seek-slider',
      )
      const volumeSlider = playerContainer.querySelector<HTMLInputElement>(
        '.ap-volume-slider',
      )
      const durationTimeLabel =
        playerContainer.querySelector<HTMLElement>('.ap-duration')
      const currentTimeLabel =
        playerContainer.querySelector<HTMLElement>('.ap-current-time')
      if (!audio || !playButton || !seekSlider || !volumeSlider) continue

      let playState = 'play'
      let raf: number | null = null

      const calculateTime = (secs: number) => {
        const minutes = Math.floor(secs / 60)
        const seconds = Math.floor(secs % 60)
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
      }
      const showRangeProgress = (rangeInput: HTMLInputElement) => {
        const prop =
          rangeInput === seekSlider ? '--seek-before-width' : '--volume-before-width'
        playerContainer.style.setProperty(
          prop,
          `${(Number(rangeInput.value) / Number(rangeInput.max)) * 100}%`,
        )
      }
      const displayDuration = () => {
        if (durationTimeLabel) {
          durationTimeLabel.textContent = calculateTime(audio.duration)
        }
      }
      const setSliderMax = () => {
        seekSlider.max = String(Math.floor(audio.duration))
      }
      const displayBufferedAmount = () => {
        if (audio.buffered.length > 0) {
          const bufferedAmount = Math.floor(
            audio.buffered.end(audio.buffered.length - 1),
          )
          playerContainer.style.setProperty(
            '--buffered-width',
            `${(bufferedAmount / Number(seekSlider.max)) * 100}%`,
          )
        }
      }
      const whilePlaying = () => {
        seekSlider.value = String(Math.floor(audio.currentTime))
        if (currentTimeLabel) {
          currentTimeLabel.textContent = calculateTime(Number(seekSlider.value))
        }
        playerContainer.style.setProperty(
          '--seek-before-width',
          `${(Number(seekSlider.value) / Number(seekSlider.max)) * 100}%`,
        )
        raf = requestAnimationFrame(whilePlaying)
      }

      const onPlay = (e: Event) => {
        if (playState === 'play') {
          ;(e.currentTarget as HTMLElement).classList.add('ap-pause')
          void audio.play()
          raf = requestAnimationFrame(whilePlaying)
          playState = 'pause'
        } else {
          ;(e.currentTarget as HTMLElement).classList.remove('ap-pause')
          audio.pause()
          if (raf) cancelAnimationFrame(raf)
          playState = 'play'
        }
      }
      const onSeekInput = (e: Event) => {
        showRangeProgress(e.target as HTMLInputElement)
        if (currentTimeLabel) {
          currentTimeLabel.textContent = calculateTime(Number(seekSlider.value))
        }
        if (!audio.paused && raf) cancelAnimationFrame(raf)
      }
      const onSeekChange = () => {
        audio.currentTime = Number(seekSlider.value)
        if (!audio.paused) raf = requestAnimationFrame(whilePlaying)
      }
      const onVolume = (e: Event) => {
        showRangeProgress(e.target as HTMLInputElement)
        audio.volume = Number((e.target as HTMLInputElement).value) / 100
      }

      playButton.addEventListener('click', onPlay)
      seekSlider.addEventListener('input', onSeekInput)
      seekSlider.addEventListener('change', onSeekChange)
      volumeSlider.addEventListener('input', onVolume)
      audio.addEventListener('progress', displayBufferedAmount)
      if (audio.readyState > 0) {
        displayDuration()
        setSliderMax()
        displayBufferedAmount()
      } else {
        audio.addEventListener('loadedmetadata', displayDuration)
        audio.addEventListener('loadedmetadata', setSliderMax)
        audio.addEventListener('loadedmetadata', displayBufferedAmount)
      }

      cleanups.push(() => {
        playButton.removeEventListener('click', onPlay)
        seekSlider.removeEventListener('input', onSeekInput)
        seekSlider.removeEventListener('change', onSeekChange)
        volumeSlider.removeEventListener('input', onVolume)
        audio.removeEventListener('progress', displayBufferedAmount)
        audio.removeEventListener('loadedmetadata', displayDuration)
        audio.removeEventListener('loadedmetadata', setSliderMax)
        audio.removeEventListener('loadedmetadata', displayBufferedAmount)
        if (raf) cancelAnimationFrame(raf)
        audio.pause()
      })
    }

    return () => {
      cleanups.reverse().forEach((fn) => fn())
    }
  }, [rootRef])
}
