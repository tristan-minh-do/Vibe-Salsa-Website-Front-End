import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/carousel.html. Original HTML was not modified. */
export default function Carousel(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      

        
    {/* Navbar */}
    <header className={"header navbar navbar-expand bg-light border-bottom border-light shadow fixed-top"} data-scroll-header={""}>
      <div className={"container-fluid pe-lg-4"}>
        <div className={"d-flex align-items-center"}>
          <a href={"typography.html"} className={"navbar-brand flex-shrink-0 py-1 py-lg-2"}>
            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
            Silicon
          </a>
          <span className={"badge bg-warning"}>UI Kit</span>
        </div>
        <div className={"d-flex align-items-center w-100"}>
          <ul className={"navbar-nav d-none d-lg-flex"} style={{ "paddingLeft": "11.75rem" }}>
            <li className={"nav-item"}>
              <a href={"../index.html"} className={"nav-link"}>
                <i className={"bx bx-desktop opacity-70 fs-lg me-1"}></i>
                 Live preview
              </a>
            </li>
            <li className={"nav-item"}>
              <a href={"../docs/getting-started.html"} className={"nav-link"}>
                <i className={"bx bx-file opacity-70 fs-lg me-1"}></i>
                 Documentation
              </a>
            </li>
          </ul>
          <button type={"button"} className={"navbar-toggler d-block d-lg-none ms-auto me-4"} data-bs-toggle={"offcanvas"} data-bs-target={"#componentsNav"} aria-controls={"componentsNav"} aria-label={"Toggle navigation"}>
            <span className={"navbar-toggler-icon"}></span>
          </button>
          <div className={"form-check form-switch mode-switch pe-lg-1 ms-lg-auto"} data-bs-toggle={"mode"}>
            <input type={"checkbox"} className={"form-check-input"} id={"theme-mode"} />
            <label className={"form-check-label d-none d-sm-block d-lg-none d-xl-block"} htmlFor={"theme-mode"}>Light</label>
            <label className={"form-check-label d-none d-sm-block d-lg-none d-xl-block"} htmlFor={"theme-mode"}>Dark</label>
          </div>
          <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary btn-sm fs-sm rounded ms-4 d-none d-lg-inline-flex"} target={"_blank"} rel={"noopener"}>
            <i className={"bx bx-cart fs-5 lh-1 me-1"}></i>
             Buy now
          </a>
        </div>
      </div>
    </header>


    {/* Main sidebar navigation */}
    <aside data-bs-theme={"dark"}>
      <div id={"componentsNav"} className={"offcanvas-lg offcanvas-start d-flex flex-column position-fixed top-0 start-0 vh-100 bg-dark border-end-lg"} style={{ "width": "21rem", "zIndex": "1045" }}>
        <div className={"offcanvas-header d-none d-lg-flex justify-content-start"}>
          <a href={"typography.html"} className={"navbar-brand text-dark d-none d-lg-flex py-0"}>
            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
            Silicon
          </a>
          <span className={"badge bg-warning d-none d-lg-inline-block"}>UI Kit</span>
        </div>
        <div className={"offcanvas-header d-block d-lg-none border-bottom"}>
          <div className={"d-flex align-items-center justify-content-between mb-3"}>
            <h5 className={"d-lg-none mb-0"}>Menu</h5>
            <button type={"button"} className={"btn-close d-lg-none"} data-bs-dismiss={"offcanvas"} data-bs-target={"#componentsNav"} aria-label={"Close"}></button>
          </div>
          <div className={"list-group list-group-flush mx-n4"}>
            <a href={"../index.html"} className={"list-group-item list-group-item-action d-flex align-items-center border-0 py-2 px-4"}>
              <i className={"bx bx-desktop fs-lg opacity-80 me-2"}></i>
              Preview
            </a>
            <a href={"../docs/getting-started.html"} className={"list-group-item list-group-item-action d-flex align-items-center border-0 py-2 px-4"}>
              <i className={"bx bx-file fs-lg opacity-80 me-2"}></i>
              Documentation
            </a>
          </div>
        </div>
        <div className={"offcanvas-body swiper scrollbar-hover overflow-hidden w-100 p-4"} data-swiper-options={"{\n          \"direction\": \"vertical\",\n          \"slidesPerView\": \"auto\",\n          \"freeMode\": true,\n          \"scrollbar\": {\n            \"el\": \".swiper-scrollbar\"\n          },\n          \"mousewheel\": true\n        }"}>
          <div className={"swiper-wrapper"}>
            <div className={"swiper-slide h-auto"}>
              <h3 className={"fs-lg"}>Content</h3>
              <div className={"list-group list-group-flush border-bottom pb-3 mb-4 mx-n4"}>
                <a href={"typography.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Typography</a>
                <a href={"https://boxicons.com/"} className={"list-group-item list-group-item-action border-0 py-2 px-4"} target={"_blank"} rel={"noopener"}>Icon font</a>
                <a href={"code.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Code</a>
                <a href={"images.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Images & figures</a>
                <a href={"tables.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tables</a>
              </div>
              <h3 className={"fs-lg"}>Components</h3>
              <div className={"list-group list-group-flush border-bottom pb-3 mb-4 mx-n4"}>
                <a href={"accordion.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Accordion</a>
                <a href={"alerts.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Alerts</a>
                <a href={"audio-player.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Audio player</a>
                <a href={"badges.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Badges</a>
                <a href={"blog-components.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Blog components</a>
                <a href={"breadcrumb.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Breadcrumb</a>
                <a href={"buttons.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Buttons</a>
                <a href={"button-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Button group</a>
                <a href={"cards.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Cards</a>
                <a href={"carousel.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Carousel (Slider)</a>
                <a href={"collapse.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Collapse</a>
                <a href={"dropdowns.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Dropdowns</a>
                <a href={"forms.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Forms</a>
                <a href={"gallery.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Gallery (Lightbox)</a>
                <a href={"image-comparison-slider.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Image comparison slider</a>
                <a href={"input-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Input group</a>
                <a href={"list-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>List group</a>
                <a href={"modal.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Modal</a>
                <a href={"navbar.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Navbar</a>
                <a href={"offcanvas.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Offcanvas</a>
                <a href={"pagination.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pagination</a>
                <a href={"parallax.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Parallax</a>
                <a href={"pills.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pills</a>
                <a href={"placeholders.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Placeholders</a>
                <a href={"popovers.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Popovers</a>
                <a href={"portfolio-components.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Portfolio components</a>
                <a href={"pricing.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pricing</a>
                <a href={"progress-bars.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Progress bars</a>
                <a href={"social-buttons.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Social buttons</a>
                <a href={"spinners.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Spinners</a>
                <a href={"steps.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Steps</a>
                <a href={"tabs.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tabs</a>
                <a href={"team.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Team</a>
                <a href={"testimonials.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Testimonials / reviews</a>
                <a href={"toasts.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Toasts</a>
                <a href={"tooltips.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tooltips</a>
                <a href={"video-popup.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Video popup</a>
              </div>
              <h3 className={"fs-lg"}>Utilities</h3>
              <div className={"list-group list-group-flush mx-n4 pb-2"}>
                <a href={"https://getbootstrap.com/docs/5.3/utilities/background/"} className={"list-group-item list-group-item-action border-0 py-2 px-4"} target={"_blank"} rel={"noopener"}>Bootstrap</a>
                <a href={"utilities.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Silicon</a>
              </div>
            </div>
          </div>
          <div className={"swiper-scrollbar end-0"}></div>
        </div>
        <div className={"offcanvas-header border-top"}>
          <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary w-100"} target={"_blank"} rel={"noopener"}>
            <i className={"bx bx-cart fs-4 lh-1 me-1"}></i>
             Buy now
          </a>
        </div>
      </div>
    </aside>


    {/* Page container */}
    <main className={"docs-container pt-5"}>
      <div className={"container-fluid px-xxl-5 px-lg-4 pt-4 pt-lg-5 pb-2 pb-lg-4"}>
        
        {/* Page title */}
        <div className={"d-sm-flex align-items-end justify-content-between ps-lg-2 ps-xxl-0 mt-2 mt-lg-0 pt-4 mb-n3"}>
          <div className={"me-4"}>
            <h1 className={"pb-1"}>Carousel (Slider)</h1>
            <p className={"text-muted fs-lg mb-2"}>A slideshow component for cycling through elements (images or slides with any content) like a carousel.</p>
          </div>
          <span className={"badge bg-warning mb-2"}>Silicon component</span>
        </div>

        {/* Info alert */}
        <div className={"alert alert-info mt-5 mb-n1 mb-lg-0"} role={"alert"}>
          <div className={"d-flex"}>
            <i className={"bx bx-info-circle lead me-2 me-sm-3"}></i>
            <div className={"text-break"}>
              <p className={"mb-2"}><strong>Carousel component</strong> depends on <strong>Swiper plugin</strong>. Make sure to link to <strong>Swiper css and js</strong> files in your document:</p>
              <ul className={"list-unstyled mb-2"}>
                <li><strong>assets/vendor/swiper/swiper-bundle.min.css</strong></li>
                <li><strong>assets/vendor/swiper/swiper-bundle.min.js</strong></li>
              </ul>
              <p>Use this page as a reference.</p>
              <p>You can pass almost any slider option to <code>{"data-swiper-options='{}'"}</code></p>
              <p className={"fw-bold mb-2"}>Usefull links</p>
              <ul className={"list-unstyled mb-1"}>
                <li className={"mb-1"}>
                  <a href={"https://swiperjs.com/demos"} className={"d-flex align-items-center fw-medium text-decoration-none"} target={"_blank"} rel={"noopener"}>
                    <i className={"bx bx-link-external me-2"}></i>
                    Swiper slider demos with code examples
                  </a>
                </li>
                <li>
                  <a href={"https://swiperjs.com/swiper-api"} className={"d-flex align-items-center fw-medium text-decoration-none"} target={"_blank"} rel={"noopener"}>
                    <i className={"bx bx-link-external me-2"}></i>
                    Swiper slider API: options, methods and events
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        

        {/* Navigation (Prev / next buttons) */}
        <section id={"carousel-navigation"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Navigation (Prev / next buttons)</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview1"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview1"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html1"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html1"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview1"} role={"tabpanel"}>
              <div className={"d-flex flex-wrap align-items-center"}>
                <div className={"d-flex my-2 me-4"}>
                  <button type={"button"} className={"btn btn-prev btn-icon btn-xl me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} className={"btn btn-next btn-icon btn-xl ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>
                <div className={"d-flex my-2 me-4"}>
                  <button type={"button"} className={"btn btn-prev btn-icon btn-lg me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} className={"btn btn-next btn-icon btn-lg ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>
                <div className={"d-flex my-2 me-4"}>
                  <button type={"button"} className={"btn btn-prev btn-icon me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} className={"btn btn-next btn-icon ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>
                <div className={"d-flex my-2"}>
                  <button type={"button"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Extra large prev/next buttons -->\n<button type=\"button\" class=\"btn btn-prev btn-icon btn-xl me-2\" aria-label=\"Previous\">\n  <i class=\"bx bx-chevron-left\"></i>\n</button>\n<button type=\"button\" class=\"btn btn-next btn-icon btn-xl ms-2\" aria-label=\"Next\">\n  <i class=\"bx bx-chevron-right\"></i>\n</button>\n\n<!-- Large prev/next buttons -->\n<button type=\"button\" class=\"btn btn-prev btn-icon btn-lg me-2\" aria-label=\"Previous\">\n  <i class=\"bx bx-chevron-left\"></i>\n</button>\n<button type=\"button\" class=\"btn btn-next btn-icon btn-lg ms-2\" aria-label=\"Next\">\n  <i class=\"bx bx-chevron-right\"></i>\n</button>\n\n<!-- Normal prev/next buttons -->\n<button type=\"button\" class=\"btn btn-prev btn-icon me-2\" aria-label=\"Previous\">\n  <i class=\"bx bx-chevron-left\"></i>\n</button>\n<button type=\"button\" class=\"btn btn-next btn-icon ms-2\" aria-label=\"Next\">\n  <i class=\"bx bx-chevron-right\"></i>\n</button>\n\n<!-- Small prev/next buttons -->\n<button type=\"button\" class=\"btn btn-prev btn-icon btn-sm me-2\" aria-label=\"Previous\">\n  <i class=\"bx bx-chevron-left\"></i>\n</button>\n<button type=\"button\" class=\"btn btn-next btn-icon btn-sm ms-2\" aria-label=\"Next\">\n  <i class=\"bx bx-chevron-right\"></i>\n</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Pagination */}
        <section id={"carousel-pagination"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Pagination</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview2"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview2"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html2"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html2"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview2"} role={"tabpanel"}>
              <div className={"row row-cols-md-2 row-cols-xl-2 g-4"}>
                <div className={"col"}>
                  <div className={"swiper swiper-nav-onhover"} data-swiper-options={"{\n                    \"spaceBetween\": 20,\n                    \"loop\": true,\n                    \"pagination\": {\n                      \"el\": \".swiper-pagination\",\n                      \"clickable\": true\n                    },\n                    \"navigation\": {\n                      \"prevEl\": \".btn-prev\",\n                      \"nextEl\": \".btn-next\"\n                    }\n                  }"}>
                    <div className={"swiper-wrapper"}>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>1</div>
                        </div>
                      </div>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>2</div>
                        </div>
                      </div>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>3</div>
                        </div>
                      </div>
                    </div>
                    <button type={"button"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                      <i className={"bx bx-chevron-left"}></i>
                    </button>
                    <button type={"button"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                      <i className={"bx bx-chevron-right"}></i>
                    </button>
                    <div className={"swiper-pagination"}></div>
                  </div>
                </div>
                <div className={"col"}>
                  <div className={"swiper swiper-nav-onhover"} data-swiper-options={"{\n                    \"spaceBetween\": 20,\n                    \"pagination\": {\n                      \"el\": \".swiper-pagination\",\n                      \"type\": \"progressbar\"\n                    },\n                    \"navigation\": {\n                      \"prevEl\": \".btn-prev\",\n                      \"nextEl\": \".btn-next\"\n                    }\n                  }"}>
                    <div className={"swiper-wrapper"}>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>1</div>
                        </div>
                      </div>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>2</div>
                        </div>
                      </div>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>3</div>
                        </div>
                      </div>
                    </div>
                    <button type={"button"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                      <i className={"bx bx-chevron-left"}></i>
                    </button>
                    <button type={"button"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                      <i className={"bx bx-chevron-right"}></i>
                    </button>
                    <div className={"swiper-pagination"}></div>
                  </div>
                </div>
                <div className={"col"}>
                  <div className={"swiper swiper-nav-onhover"} data-swiper-options={"{\n                    \"spaceBetween\": 20,\n                    \"pagination\": {\n                      \"el\": \".swiper-pagination\",\n                      \"type\": \"fraction\"\n                    },\n                    \"navigation\": {\n                      \"prevEl\": \".btn-prev\",\n                      \"nextEl\": \".btn-next\"\n                    }\n                  }"}>
                    <div className={"swiper-wrapper"}>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>1</div>
                        </div>
                      </div>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>2</div>
                        </div>
                      </div>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>3</div>
                        </div>
                      </div>
                    </div>
                    <button type={"button"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                      <i className={"bx bx-chevron-left"}></i>
                    </button>
                    <button type={"button"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                      <i className={"bx bx-chevron-right"}></i>
                    </button>
                    <div className={"swiper-pagination text-muted fs-4 lh-1 opacity-50 fw-bold"}></div>
                  </div>
                </div>
                <div className={"col"}>
                  <div className={"swiper swiper-pager swiper-nav-onhover"} data-swiper-options={"{\n                    \"spaceBetween\": 20,\n                    \"loop\": true,\n                    \"pager\": true,\n                    \"navigation\": {\n                      \"prevEl\": \".page-prev\",\n                      \"nextEl\": \".page-next\"\n                    }\n                  }"}>
                    <div className={"swiper-wrapper"}>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>1</div>
                        </div>
                      </div>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>2</div>
                        </div>
                      </div>
                      <div className={"swiper-slide"}>
                        <div className={"ratio ratio-16x9 bg-secondary"}>
                          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>3</div>
                        </div>
                      </div>
                    </div>
                    <nav className={"pagination d-flex justify-content-center position-absolute bottom-0 zindex-2 start-50 translate-middle-x px-2 mb-3"}>
                      <div className={"page-item me-2"}>
                        <a className={"page-link page-prev btn-icon btn-sm"} href={"#"} aria-label={"Previous page"}>
                          <i className={"bx bx-chevron-left"}></i>
                        </a>
                      </div>
                      <ul className={"list-unstyled d-flex justify-content-center mb-0"}></ul>
                      <div className={"page-item ms-2"}>
                        <a className={"page-link page-next btn-icon btn-sm"} href={"#"} aria-label={"Next page"}>
                          <i className={"bx bx-chevron-right"}></i>
                        </a>
                      </div>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Pagination: Bullets -->\n<div class=\"swiper swiper-nav-onhover\" data-swiper-options='{\n  \"spaceBetween\": 20,\n  \"loop\": true,\n  \"pagination\": {\n    \"el\": \".swiper-pagination\",\n    \"clickable\": true\n  },\n  \"navigation\": {\n    \"prevEl\": \".btn-prev\",\n    \"nextEl\": \".btn-next\"\n  }\n}'>\n  <div class=\"swiper-wrapper\">\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">1</div>\n      </div>\n    </div>\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">2</div>\n      </div>\n    </div>\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">3</div>\n      </div>\n    </div>\n  </div>\n\n  <!-- Prev button -->\n  <button type=\"button\" class=\"btn btn-prev btn-icon btn-sm me-2\" aria-label=\"Previous\">\n    <i class=\"bx bx-chevron-left\"></i>\n  </button>\n\n  <!-- Next button -->\n  <button type=\"button\" class=\"btn btn-next btn-icon btn-sm ms-2\" aria-label=\"Next\">\n    <i class=\"bx bx-chevron-right\"></i>\n  </button>\n\n  <!-- Pagination -->\n  <div class=\"swiper-pagination\"></div>\n</div>\n\n\n<!-- Pagination: Progress bar -->\n<div class=\"swiper swiper-nav-onhover\" data-swiper-options='{\n  \"spaceBetween\": 20,\n  \"pagination\": {\n    \"el\": \".swiper-pagination\",\n    \"type\": \"progressbar\"\n  },\n  \"navigation\": {\n    \"prevEl\": \".btn-prev\",\n    \"nextEl\": \".btn-next\"\n  }\n}'>\n  <div class=\"swiper-wrapper\">\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">1</div>\n      </div>\n    </div>\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">2</div>\n      </div>\n    </div>\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">3</div>\n      </div>\n    </div>\n  </div>\n\n  <!-- Prev button -->\n  <button type=\"button\" class=\"btn btn-prev btn-icon btn-sm me-2\" aria-label=\"Previous\">\n    <i class=\"bx bx-chevron-left\"></i>\n  </button>\n\n  <!-- Next button -->\n  <button type=\"button\" class=\"btn btn-next btn-icon btn-sm ms-2\" aria-label=\"Next\">\n    <i class=\"bx bx-chevron-right\"></i>\n  </button>\n\n  <!-- Pagination -->\n  <div class=\"swiper-pagination\"></div>\n</div>\n\n\n<!-- Pagination: Fraction -->\n<div class=\"swiper swiper-nav-onhover\" data-swiper-options='{\n  \"spaceBetween\": 20,\n  \"pagination\": {\n    \"el\": \".swiper-pagination\",\n    \"type\": \"fraction\"\n  },\n  \"navigation\": {\n    \"prevEl\": \".btn-prev\",\n    \"nextEl\": \".btn-next\"\n  }\n}'>\n  <div class=\"swiper-wrapper\">\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">1</div>\n      </div>\n    </div>\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">2</div>\n      </div>\n    </div>\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">3</div>\n      </div>\n    </div>\n  </div>\n\n  <!-- Prev button -->\n  <button type=\"button\" class=\"btn btn-prev btn-icon btn-sm me-2\" aria-label=\"Previous\">\n    <i class=\"bx bx-chevron-left\"></i>\n  </button>\n\n  <!-- Next button -->\n  <button type=\"button\" class=\"btn btn-next btn-icon btn-sm ms-2\" aria-label=\"Next\">\n    <i class=\"bx bx-chevron-right\"></i>\n  </button>\n\n  <!-- Pagination -->\n  <div class=\"swiper-pagination text-muted fs-4 lh-1 opacity-50 fw-bold\"></div>\n</div>\n\n\n<!-- Pagination: Pager -->\n<div class=\"swiper swiper-pager swiper-nav-onhover\" data-swiper-options='{\n  \"spaceBetween\": 20,\n  \"loop\": true,\n  \"pager\": true,\n  \"navigation\": {\n    \"prevEl\": \".page-prev\",\n    \"nextEl\": \".page-next\"\n  }\n}'>\n  <div class=\"swiper-wrapper\">\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">1</div>\n      </div>\n    </div>\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">2</div>\n      </div>\n    </div>\n\n    <!-- Item -->\n    <div class=\"swiper-slide\">\n      <div class=\"ratio ratio-16x9 bg-secondary\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">3</div>\n      </div>\n    </div>\n  </div>\n\n  <!-- Pagination (pager) -->\n  <nav class=\"pagination d-flex justify-content-center position-absolute bottom-0 zindex-2 start-50 translate-middle-x px-2 mb-3\">\n    <div class=\"page-item me-2\">\n      <a class=\"page-link page-prev btn-icon btn-sm\" href=\"#\" aria-label=\"Previous page\">\n        <i class=\"bx bx-chevron-left\"></i>\n      </a>\n    </div>\n    <ul class=\"list-unstyled d-flex justify-content-center mb-0\"></ul>\n    <div class=\"page-item ms-2\">\n      <a class=\"page-link page-next btn-icon btn-sm\" href=\"#\" aria-label=\"Next page\">\n        <i class=\"bx bx-chevron-right\"></i>\n      </a>\n    </div>\n  </nav>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Multiple slides (Responsive) + Arrows and bullets outside */}
        <section id={"carousel-multiple-slides"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Multiple slides (Responsive) + Arrows and bullets outside</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview3"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview3"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html3"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html3"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview3"} role={"tabpanel"}>
              <div className={"position-relative px-xl-5"}>
                <button type={"button"} id={"prev-news"} className={"btn btn-prev btn-icon btn-sm position-absolute top-50 start-0 translate-middle-y d-none d-xl-inline-flex"} aria-label={"Previous"}>
                  <i className={"bx bx-chevron-left"}></i>
                </button>
                <button type={"button"} id={"next-news"} className={"btn btn-next btn-icon btn-sm position-absolute top-50 end-0 translate-middle-y d-none d-xl-inline-flex"} aria-label={"Next"}>
                  <i className={"bx bx-chevron-right"}></i>
                </button>
                <div className={"px-xl-2"}>
                  <div className={"swiper mx-n2"} data-swiper-options={"{\n                    \"slidesPerView\": 1,\n                    \"loop\": true,\n                    \"pagination\": {\n                      \"el\": \".swiper-pagination\",\n                      \"clickable\": true\n                    },\n                    \"navigation\": {\n                      \"prevEl\": \"#prev-news\",\n                      \"nextEl\": \"#next-news\"\n                    },\n                    \"breakpoints\": {\n                      \"500\": {\n                        \"slidesPerView\": 2\n                      },\n                      \"1600\": {\n                        \"slidesPerView\": 3\n                      }\n                    }\n                  }"}>
                    <div className={"swiper-wrapper"}>
                      <div className={"swiper-slide h-auto pb-3"}>
                        <article className={"card h-100 border-0 shadow-sm mx-2"}>
                          <div className={"position-relative"}>
                            <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                            <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                              <i className={"bx bx-bookmark"}></i>
                            </a>
                            <img src={"/assets/img/landing/financial/news/01.jpg"} className={"card-img-top"} alt={"Image"} />
                          </div>
                          <div className={"card-body pb-4"}>
                            <div className={"d-flex align-items-center justify-content-between mb-3"}>
                              <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Business</a>
                              <span className={"fs-sm text-muted"}>12 hours ago</span>
                            </div>
                            <h3 className={"h5 mb-0"}>
                              <a href={"#"}>How agile is your forecasting process?</a>
                            </h3>
                          </div>
                          <div className={"card-footer py-4"}>
                            <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                              <img src={"/assets/img/avatar/40.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                              <div className={"ps-3"}>
                                <h6 className={"fs-base fw-semibold mb-0"}>Marvin McKinney</h6>
                                <span className={"fs-sm text-muted"}>Deputy Director</span>
                              </div>
                            </a>
                          </div>
                        </article>
                      </div>
                      <div className={"swiper-slide h-auto pb-3"}>
                        <article className={"card h-100 border-0 shadow-sm mx-2"}>
                          <div className={"position-relative"}>
                            <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                            <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                              <i className={"bx bx-bookmark"}></i>
                            </a>
                            <img src={"/assets/img/landing/financial/news/02.jpg"} className={"card-img-top"} alt={"Image"} />
                          </div>
                          <div className={"card-body pb-4"}>
                            <div className={"d-flex align-items-center justify-content-between mb-3"}>
                              <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Enterprise</a>
                              <span className={"fs-sm text-muted"}>1 day ago</span>
                            </div>
                            <h3 className={"h5 mb-0"}>
                              <a href={"#"}>A future with high public debt: low-for-long is not low forever</a>
                            </h3>
                          </div>
                          <div className={"card-footer py-4"}>
                            <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                              <img src={"/assets/img/avatar/04.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                              <div className={"ps-3"}>
                                <h6 className={"fs-base fw-semibold mb-0"}>Jenny Wilson</h6>
                                <span className={"fs-sm text-muted"}>Financial Expert</span>
                              </div>
                            </a>
                          </div>
                        </article>
                      </div>
                      <div className={"swiper-slide h-auto pb-3"}>
                        <article className={"card h-100 border-0 shadow-sm mx-2"}>
                          <div className={"position-relative"}>
                            <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                            <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                              <i className={"bx bx-bookmark"}></i>
                            </a>
                            <img src={"/assets/img/landing/financial/news/03.jpg"} className={"card-img-top"} alt={"Image"} />
                          </div>
                          <div className={"card-body pb-4"}>
                            <div className={"d-flex align-items-center justify-content-between mb-3"}>
                              <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Finance</a>
                              <span className={"fs-sm text-muted"}>Nov 24, 2023</span>
                            </div>
                            <h3 className={"h5 mb-0"}>
                              <a href={"#"}>Understanding the rise in long-term rates</a>
                            </h3>
                          </div>
                          <div className={"card-footer py-4"}>
                            <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                              <img src={"/assets/img/avatar/05.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                              <div className={"ps-3"}>
                                <h6 className={"fs-base fw-semibold mb-0"}>Albert Flores</h6>
                                <span className={"fs-sm text-muted"}>Financial Counsellor</span>
                              </div>
                            </a>
                          </div>
                        </article>
                      </div>
                      <div className={"swiper-slide h-auto pb-3"}>
                        <article className={"card h-100 border-0 shadow-sm mx-2"}>
                          <div className={"position-relative"}>
                            <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                            <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                              <i className={"bx bx-bookmark"}></i>
                            </a>
                            <img src={"/assets/img/landing/financial/news/04.jpg"} className={"card-img-top"} alt={"Image"} />
                          </div>
                          <div className={"card-body pb-4"}>
                            <div className={"d-flex align-items-center justify-content-between mb-3"}>
                              <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Ticks & Trips</a>
                              <span className={"fs-sm text-muted"}>Oct 13, 2023</span>
                            </div>
                            <h3 className={"h5 mb-0"}>
                              <a href={"#"}>Stocks making the biggest moves after hours</a>
                            </h3>
                          </div>
                          <div className={"card-footer py-4"}>
                            <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                              <img src={"/assets/img/avatar/41.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                              <div className={"ps-3"}>
                                <h6 className={"fs-base fw-semibold mb-0"}>Jerome Bell</h6>
                                <span className={"fs-sm text-muted"}>Business Analyst</span>
                              </div>
                            </a>
                          </div>
                        </article>
                      </div>
                    </div>
                    <div className={"swiper-pagination position-relative bottom-0 mt-4 mb-lg-2"}></div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Multiple slides responsive slider with external Prev / Next buttons and bullets outside -->\n<div class=\"position-relative px-xl-5\">\n\n  <!-- Slider prev/next buttons -->\n  <button type=\"button\" id=\"prev-news\" class=\"btn btn-prev btn-icon btn-sm position-absolute top-50 start-0 translate-middle-y d-none d-xl-inline-flex\" aria-label=\"Previous\">\n    <i class=\"bx bx-chevron-left\"></i>\n  </button>\n  <button type=\"button\" id=\"next-news\" class=\"btn btn-next btn-icon btn-sm position-absolute top-50 end-0 translate-middle-y d-none d-xl-inline-flex\" aria-label=\"Next\">\n    <i class=\"bx bx-chevron-right\"></i>\n  </button>\n\n  <!-- Slider -->\n  <div class=\"px-xl-2\">\n    <div class=\"swiper mx-n2\" data-swiper-options='{\n      \"slidesPerView\": 1,\n      \"loop\": true,\n      \"pagination\": {\n        \"el\": \".swiper-pagination\",\n        \"clickable\": true\n      },\n      \"navigation\": {\n        \"prevEl\": \"#prev-news\",\n        \"nextEl\": \"#next-news\"\n      },\n      \"breakpoints\": {\n        \"500\": {\n          \"slidesPerView\": 2\n        },\n        \"1000\": {\n          \"slidesPerView\": 3\n        }\n      }\n    }'>\n      <div class=\"swiper-wrapper\">\n\n        <!-- Item -->\n        <div class=\"swiper-slide h-auto pb-3\">\n          <article class=\"card h-100 border-0 shadow-sm mx-2\">\n            <div class=\"position-relative\">\n              <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100\" aria-label=\"Read more\"></a>\n              <a href=\"#\" class=\"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n                <i class=\"bx bx-bookmark\"></i>\n              </a>\n              <img src=\"assets/img/landing/financial/news/01.jpg\" class=\"card-img-top\" alt=\"Image\">\n            </div>\n            <div class=\"card-body pb-4\">\n              <div class=\"d-flex align-items-center justify-content-between mb-3\">\n                <a href=\"#\" class=\"badge fs-sm text-nav bg-secondary text-decoration-none\">Business</a>\n                <span class=\"fs-sm text-muted\">12 hours ago</span>\n              </div>\n              <h3 class=\"h5 mb-0\">\n                <a href=\"#\">How agile is your forecasting process?</a>\n              </h3>\n            </div>\n            <div class=\"card-footer py-4\">\n              <a href=\"#\" class=\"d-flex align-items-center text-decoration-none\">\n                <img src=\"assets/img/avatar/40.jpg\" class=\"rounded-circle\" width=\"48\" alt=\"Avatar\">\n                <div class=\"ps-3\">\n                  <h6 class=\"fs-base fw-semibold mb-0\">Marvin McKinney</h6>\n                  <span class=\"fs-sm text-muted\">Deputy Director, Capital Department</span>\n                </div>\n              </a>\n            </div>\n          </article>\n        </div>\n\n        <!-- Item -->\n        <div class=\"swiper-slide h-auto pb-3\">\n          <article class=\"card h-100 border-0 shadow-sm mx-2\">\n            <div class=\"position-relative\">\n              <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100\" aria-label=\"Read more\"></a>\n              <a href=\"#\" class=\"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n                <i class=\"bx bx-bookmark\"></i>\n              </a>\n              <img src=\"assets/img/landing/financial/news/02.jpg\" class=\"card-img-top\" alt=\"Image\">\n            </div>\n            <div class=\"card-body pb-4\">\n              <div class=\"d-flex align-items-center justify-content-between mb-3\">\n                <a href=\"#\" class=\"badge fs-sm text-nav bg-secondary text-decoration-none\">Enterprise</a>\n                <span class=\"fs-sm text-muted\">1 day ago</span>\n              </div>\n              <h3 class=\"h5 mb-0\">\n                <a href=\"#\">A future with high public debt: low-for-long is not low forever</a>\n              </h3>\n            </div>\n            <div class=\"card-footer py-4\">\n              <a href=\"#\" class=\"d-flex align-items-center text-decoration-none\">\n                <img src=\"assets/img/avatar/04.jpg\" class=\"rounded-circle\" width=\"48\" alt=\"Avatar\">\n                <div class=\"ps-3\">\n                  <h6 class=\"fs-base fw-semibold mb-0\">Jenny Wilson</h6>\n                  <span class=\"fs-sm text-muted\">Financial Sector Expert</span>\n                </div>\n              </a>\n            </div>\n          </article>\n        </div>\n\n        <!-- Item -->\n        <div class=\"swiper-slide h-auto pb-3\">\n          <article class=\"card h-100 border-0 shadow-sm mx-2\">\n            <div class=\"position-relative\">\n              <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100\" aria-label=\"Read more\"></a>\n              <a href=\"#\" class=\"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n                <i class=\"bx bx-bookmark\"></i>\n              </a>\n              <img src=\"assets/img/landing/financial/news/03.jpg\" class=\"card-img-top\" alt=\"Image\">\n            </div>\n            <div class=\"card-body pb-4\">\n              <div class=\"d-flex align-items-center justify-content-between mb-3\">\n                <a href=\"#\" class=\"badge fs-sm text-nav bg-secondary text-decoration-none\">Finance</a>\n                <span class=\"fs-sm text-muted\">Nov 24, 2023</span>\n              </div>\n              <h3 class=\"h5 mb-0\">\n                <a href=\"#\">Understanding the rise in long-term rates</a>\n              </h3>\n            </div>\n            <div class=\"card-footer py-4\">\n              <a href=\"#\" class=\"d-flex align-items-center text-decoration-none\">\n                <img src=\"assets/img/avatar/05.jpg\" class=\"rounded-circle\" width=\"48\" alt=\"Avatar\">\n                <div class=\"ps-3\">\n                  <h6 class=\"fs-base fw-semibold mb-0\">Albert Flores</h6>\n                  <span class=\"fs-sm text-muted\">Financial Counsellor and Director</span>\n                </div>\n              </a>\n            </div>\n          </article>\n        </div>\n\n        <!-- Item -->\n        <div class=\"swiper-slide h-auto pb-3\">\n          <article class=\"card h-100 border-0 shadow-sm mx-2\">\n            <div class=\"position-relative\">\n              <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100\" aria-label=\"Read more\"></a>\n              <a href=\"#\" class=\"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n                <i class=\"bx bx-bookmark\"></i>\n              </a>\n              <img src=\"assets/img/landing/financial/news/04.jpg\" class=\"card-img-top\" alt=\"Image\">\n            </div>\n            <div class=\"card-body pb-4\">\n              <div class=\"d-flex align-items-center justify-content-between mb-3\">\n                <a href=\"#\" class=\"badge fs-sm text-nav bg-secondary text-decoration-none\">Ticks & Trips</a>\n                <span class=\"fs-sm text-muted\">Oct 13, 2023</span>\n              </div>\n              <h3 class=\"h5 mb-0\">\n                <a href=\"#\">Stocks making the biggest moves after hours</a>\n              </h3>\n            </div>\n            <div class=\"card-footer py-4\">\n              <a href=\"#\" class=\"d-flex align-items-center text-decoration-none\">\n                <img src=\"assets/img/avatar/41.jpg\" class=\"rounded-circle\" width=\"48\" alt=\"Avatar\">\n                <div class=\"ps-3\">\n                  <h6 class=\"fs-base fw-semibold mb-0\">Jerome Bell</h6>\n                  <span class=\"fs-sm text-muted\">Business Analyst</span>\n                </div>\n              </a>\n            </div>\n          </article>\n        </div>\n      </div>\n\n      <!-- Pagination (bullets) -->\n      <div class=\"swiper-pagination position-relative bottom-0 mt-4 mb-lg-2\"></div>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Link slides to outside content */}
        <section id={"carousel-link-to-content"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Link slides to outside content</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview4"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview4"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html4"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html4"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview4"} role={"tabpanel"}>
              <div className={"position-relative py-lg-2 py-xl-4"}>
                <div className={"swiper-tabs position-absolute top-0 start-0 w-100 h-100"}>
                  <div id={"image-1"} className={"position-absolute top-0 start-0 w-100 h-100 bg-position-center bg-repeat-0 bg-size-cover swiper-tab active"} style={{ "backgroundImage": "url(/assets/img/landing/software-agency-1/case-study01.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-35"}></span>
                  </div>
                  <div id={"image-2"} className={"position-absolute top-0 start-0 w-100 h-100 bg-position-center bg-repeat-0 bg-size-cover swiper-tab"} style={{ "backgroundImage": "url(/assets/img/landing/software-agency-1/case-study02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-35"}></span>
                  </div>
                </div>
                <div className={"container position-relative zindex-5 ps-md-5 py-5"}>
                  <div className={"row py-2 py-md-3"}>
                    <div className={"col-xxl-6 col-xl-7 col-md-9"}>
                      <div className={"d-flex justify-content-center justify-content-md-start pb-3 mb-3"}>
                        <button type={"button"} id={"case-study-prev"} className={"btn btn-prev btn-icon btn-sm bg-white me-2"} aria-label={"Previous"}>
                          <i className={"bx bx-chevron-left"}></i>
                        </button>
                        <button type={"button"} id={"case-study-next"} className={"btn btn-next btn-icon btn-sm bg-white ms-2"} aria-label={"Next"}>
                          <i className={"bx bx-chevron-right"}></i>
                        </button>
                      </div>
                      <div className={"card bg-white shadow-sm p-3"}>
                        <div className={"card-body"}>
                          <div className={"swiper"} data-swiper-options={"{\n                            \"spaceBetween\": 30,\n                            \"loop\": true,\n                            \"tabs\": true,\n                            \"pagination\": {\n                              \"el\": \"#case-study-pagination\",\n                              \"clickable\": true\n                            },\n                            \"navigation\": {\n                              \"prevEl\": \"#case-study-prev\",\n                              \"nextEl\": \"#case-study-next\"\n                            }\n                          }"}>
                            <div className={"swiper-wrapper"}>
                              <div className={"swiper-slide"} data-swiper-tab={"#image-1"}>
                                <img src={"/assets/img/landing/software-agency-1/case-study-logo01.png"} className={"d-block mb-3"} width={72} alt={"Logo"} />
                                <h3 className={"mb-2"}>Cashless payment case study</h3>
                                <p className={"fs-sm text-muted border-bottom pb-3 mb-3"}>Payment Service Provider Company</p>
                                <p className={"pb-2 pb-lg-3 mb-3"}>Aenean dolor elit tempus tellus imperdiet. Elementum, ac convallis morbi sit est feugiat ultrices. Cras tortor maecenas pulvinar nec ac justo. Massa sem eget semper...</p>
                                <a href={"#"} className={"btn btn-primary"}>View case study</a>
                              </div>
                              <div className={"swiper-slide"} data-swiper-tab={"#image-2"}>
                                <img src={"/assets/img/landing/software-agency-1/case-study-logo02.png"} className={"d-block mb-3"} width={72} alt={"Logo"} />
                                <h3 className={"mb-2"}>Smart tech case study</h3>
                                <p className={"fs-sm text-muted border-bottom pb-3 mb-3"}>Data Analytics Company</p>
                                <p className={"pb-2 pb-lg-3 mb-3"}>Adipiscing quis a at ligula. Gravida gravida diam rhoncus cursus in. Turpis sagittis tempor gravida phasellus sapien. Faucibus donec consectetur sed id sit nisl.</p>
                                <a href={"#"} className={"btn btn-primary"}>View case study</a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"pt-4 mt-3"} data-bs-theme={"dark"}>
                        <div id={"case-study-pagination"} className={"swiper-pagination position-relative bottom-0"}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Link swiper slides to any content via swiper-tabs. Place outside of any container -->\n<div class=\"position-relative py-lg-4 py-xl-5\">\n\n  <!-- Swiper tabs -->\n  <div class=\"swiper-tabs position-absolute top-0 start-0 w-100 h-100\">\n    <div id=\"image-1\" class=\"position-absolute top-0 start-0 w-100 h-100 bg-position-center bg-repeat-0 bg-size-cover swiper-tab active\" style=\"background-image: url(assets/img/landing/software-agency-1/case-study01.jpg);\">\n      <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-35\"></span>\n    </div>\n    <div id=\"image-2\" class=\"position-absolute top-0 start-0 w-100 h-100 bg-position-center bg-repeat-0 bg-size-cover swiper-tab\" style=\"background-image: url(assets/img/landing/software-agency-1/case-study02.jpg);\">\n      <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-35\"></span>\n    </div>\n  </div>\n\n  <!-- Swiper slider -->\n  <div class=\"container position-relative zindex-5 py-5\">\n    <div class=\"row py-2 py-md-3\">\n      <div class=\"col-xl-5 col-lg-7 col-md-9\">\n\n        <!-- Slider controls (Prev / next) -->\n        <div class=\"d-flex justify-content-center justify-content-md-start pb-3 mb-3\">\n          <button type=\"button\" id=\"case-study-prev\" class=\"btn btn-prev btn-icon btn-sm bg-white me-2\" aria-label=\"Previous\">\n            <i class=\"bx bx-chevron-left\"></i>\n          </button>\n          <button type=\"button\" id=\"case-study-next\" class=\"btn btn-next btn-icon btn-sm bg-white ms-2\" aria-label=\"Next\">\n            <i class=\"bx bx-chevron-right\"></i>\n          </button>\n        </div>\n\n        <!-- Card -->\n        <div class=\"card bg-white shadow-sm p-3\">\n          <div class=\"card-body\">\n            <div class=\"swiper\" data-swiper-options='{\n              \"spaceBetween\": 30,\n              \"loop\": true,\n              \"tabs\": true,\n              \"pagination\": {\n                \"el\": \"#case-study-pagination\",\n                \"clickable\": true\n              },\n              \"navigation\": {\n                \"prevEl\": \"#case-study-prev\",\n                \"nextEl\": \"#case-study-next\"\n              }\n            }'>\n              <div class=\"swiper-wrapper\">\n\n                <!-- Item -->\n                <div class=\"swiper-slide\" data-swiper-tab=\"#image-1\">\n                  <img src=\"assets/img/landing/software-agency-1/case-study-logo01.png\" class=\"d-block mb-3\" width=\"72\" alt=\"Logo\">\n                  <h3 class=\"mb-2\">Cashless payment \"udy</h3>\n                  <p class=\"fs-sm text-muted border-bottom pb-3 mb-3\">Payment Service Provider Company</p>\n                  <p class=\"pb-2 pb-lg-3 mb-3\">Aenean dolor elit tempus tellus imperdiet. Elementum, ac convallis morbi sit est feugiat ultrices. Cras tortor maecenas pulvinar nec ac justo. Massa sem eget semper...</p>\n                  <a href=\"#\" class=\"btn btn-primary\">View \"udy</a>\n                </div>\n\n                <!-- Item -->\n                <div class=\"swiper-slide\" data-swiper-tab=\"#image-2\">\n                  <img src=\"assets/img/landing/software-agency-1/case-study-logo02.png\" class=\"d-block mb-3\" width=\"72\" alt=\"Logo\">\n                  <h3 class=\"mb-2\">Smart tech \"udy</h3>\n                  <p class=\"fs-sm text-muted border-bottom pb-3 mb-3\">Data Analytics Company</p>\n                  <p class=\"pb-2 pb-lg-3 mb-3\">Adipiscing quis a at ligula. Gravida gravida diam rhoncus cursus in. Turpis sagittis tempor gravida phasellus sapien. Faucibus donec consectetur sed id sit nisl.</p>\n                  <a href=\"#\" class=\"btn btn-primary\">View \"udy</a>\n                </div>\n              </div>\n            </div>\n          </div>\n        </div>\n\n        <!-- Pagination (bullets) -->\n        <div class=\"pt-4 mt-3\" data-bs-theme=\"dark\">\n          <div id=\"case-study-pagination\" class=\"swiper-pagination position-relative bottom-0\"></div>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Fade transition */}
        <section id={"carousel-fade"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Fade transition</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview5"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview5"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html5"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html5"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview5"} role={"tabpanel"}>
              <div className={"swiper swiper-nav-onhover"} data-swiper-options={"{\n                \"effect\": \"fade\",\n                \"loop\": true,\n                \"navigation\": {\n                  \"prevEl\": \".btn-prev\",\n                  \"nextEl\": \".btn-next\"\n                }\n              }"}>
                <div className={"swiper-wrapper"}>
                  <div className={"swiper-slide bg-light"}>
                    <div className={"ratio ratio-21x9 bg-faded-info"}>
                      <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>1</div>
                    </div>
                  </div>
                  <div className={"swiper-slide bg-light"}>
                    <div className={"ratio ratio-21x9 bg-faded-success"}>
                      <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>2</div>
                    </div>
                  </div>
                  <div className={"swiper-slide bg-light"}>
                    <div className={"ratio ratio-21x9 bg-faded-warning"}>
                      <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4"}>3</div>
                    </div>
                  </div>
                </div>
                <button type={"button"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                  <i className={"bx bx-chevron-left"}></i>
                </button>
                <button type={"button"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                  <i className={"bx bx-chevron-right"}></i>
                </button>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Fade transition -->\n<div class=\"swiper swiper-nav-onhover\" data-swiper-options='{\n  \"effect\": \"fade\",\n  \"loop\": true,\n  \"navigation\": {\n    \"prevEl\": \".btn-prev\",\n    \"nextEl\": \".btn-next\"\n  }\n}'>\n  <div class=\"swiper-wrapper\">\n\n    <!-- Slide -->\n    <div class=\"swiper-slide bg-light\">\n      <div class=\"ratio ratio-21x9 bg-faded-info\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">1</div>\n      </div>\n    </div>\n\n    <!-- Slide -->\n    <div class=\"swiper-slide bg-light\">\n      <div class=\"ratio ratio-21x9 bg-faded-success\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">2</div>\n      </div>\n    </div>\n\n    <!-- Slide -->\n    <div class=\"swiper-slide bg-light\">\n      <div class=\"ratio ratio-21x9 bg-faded-warning\">\n        <div class=\"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center display-4\">3</div>\n      </div>\n    </div>\n  </div>\n\n  <!-- Prev / next buttons -->\n  <button type=\"button\" class=\"btn btn-prev btn-icon btn-sm me-2\" aria-label=\"Previous\">\n    <i class=\"bx bx-chevron-left\"></i>\n  </button>\n  <button type=\"button\" class=\"btn btn-next btn-icon btn-sm ms-2\" aria-label=\"Next\">\n    <i class=\"bx bx-chevron-right\"></i>\n  </button>\n</div>"}</code></pre>
            </div>
          </div>
        </section>
      </div>
    </main>


    {/* Jump to anchor navigation */}
    <aside id={"jumpToNav"} className={"side-nav side-nav-end d-none d-xxl-block position-fixed top-0 end-0 vh-100 py-5"} style={{ "width": "20rem" }}>
      <h3 className={"fs-lg mt-5 pt-5"}>Jump to</h3>
      <ul className={"nav"}>
        <li className={"nav-item"}>
          <a href={"#carousel-navigation"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Navigation (Prev / next buttons)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#carousel-pagination"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Pagination</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#carousel-multiple-slides"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Multiple slides (Responsive) + Arrows and bullets outside</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#carousel-link-to-content"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Link slides to outside content</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#carousel-fade"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Fade transition</a>
        </li>
      </ul>
    </aside>


    {/* Back to top button */}
    <a href={"#top"} className={"btn-scroll-top"} data-scroll={""}>
      <span className={"btn-scroll-top-tooltip text-muted fs-sm me-2"}>Top</span>
      <i className={"btn-scroll-top-icon bx bx-chevron-up"}></i>
    </a>


    {/* Vendor Scripts */}
    
    
    
    
    
    
    

    {/* Main Theme Script */}
    
  


    </div>
  )
}
