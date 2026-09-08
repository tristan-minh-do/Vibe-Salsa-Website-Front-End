import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/pagination.html. Original HTML was not modified. */
export default function Pagination(): JSX.Element {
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
                <a href={"carousel.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Carousel (Slider)</a>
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
                <a href={"pagination.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Pagination</a>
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
            <h1 className={"pb-1"}>Pagination</h1>
            <p className={"text-muted fs-lg mb-2"}>Indicate a series of related content exists across multiple pages.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/pagination/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Default example */}
        <section id={"pagination-default"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Default example</h2>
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
              <nav aria-label={"Page navigation example"}>
                <ul className={"pagination"}>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"}>
                      <i className={"bx bx-chevron-left ms-n1 me-1"}></i>
                      Prev
                    </a>
                  </li>
                  <li className={"page-item disabled d-sm-none"}>
                    <span className={"page-link text-body"}>2 / 5</span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>1</a>
                  </li>
                  <li className={"page-item active d-none d-sm-block"} aria-current={"page"}>
                    <span className={"page-link"}>2<span className={"visually-hidden"}>(current)</span></span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>3</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>4</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>5</a>
                  </li>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"}>
                      Next
                      <i className={"bx bx-chevron-right me-n1 ms-1"}></i>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Pagination: Basic example -->\n<nav aria-label=\"Page navigation example\">\n  <ul class=\"pagination\">\n    <li class=\"page-item\">\n      <a href=\"#\" class=\"page-link\">\n        <i class=\"bx bx-chevron-left ms-n1 me-1\"></i>\n        Prev\n      </a>\n    </li>\n    <li class=\"page-item disabled d-sm-none\">\n      <span class=\"page-link text-body\">2 / 5</span>\n    </li>\n    <li class=\"page-item d-none d-sm-block\">\n      <a href=\"#\" class=\"page-link\">1</a>\n    </li>\n    <li class=\"page-item active d-none d-sm-block\" aria-current=\"page\">\n      <span class=\"page-link\">\n        2\n        <span class=\"visually-hidden\">(current)</span>\n      </span>\n    </li>\n    <li class=\"page-item d-none d-sm-block\">\n      <a href=\"#\" class=\"page-link\">3</a>\n    </li>\n    <li class=\"page-item d-none d-sm-block\">\n      <a href=\"#\" class=\"page-link\">4</a>\n    </li>\n    <li class=\"page-item d-none d-sm-block\">\n      <a href=\"#\" class=\"page-link\">5</a>\n    </li>\n    <li class=\"page-item\">\n      <a href=\"#\" class=\"page-link\">\n        Next\n        <i class=\"bx bx-chevron-right me-n1 ms-1\"></i>\n      </a>\n    </li>\n  </ul>\n</nav>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Prev / next icons only */}
        <section id={"pagination-icons"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Prev / next icons only</h2>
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
              <nav aria-label={"Page navigation example"}>
                <ul className={"pagination"}>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"} aria-label={"Previous page"}>
                      <i className={"bx bx-chevron-left mx-n1"}></i>
                    </a>
                  </li>
                  <li className={"page-item disabled d-sm-none"}>
                    <span className={"page-link text-body"}>2 / 5</span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>1</a>
                  </li>
                  <li className={"page-item active d-none d-sm-block"} aria-current={"page"}>
                    <span className={"page-link"}>2<span className={"visually-hidden"}>(current)</span></span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>3</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>4</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>5</a>
                  </li>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"} aria-label={"Next page"}>
                      <i className={"bx bx-chevron-right mx-n1"}></i>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Pagination with prev / next icons only -->\n<nav aria-label=\"Page navigation example\">\n  <ul class=\"pagination\">\n    <li class=\"page-item\">\n      <a href=\"#\" class=\"page-link\" aria-label=\"Previous page\">\n        <i class=\"bx bx-chevron-left mx-n1\"></i>\n      </a>\n    </li>\n    <li class=\"page-item disabled d-sm-none\">\n      <span class=\"page-link text-body\">2 / 5</span>\n    </li>\n    <li class=\"page-item d-none d-sm-block\">\n      <a href=\"#\" class=\"page-link\">1</a>\n    </li>\n    <li class=\"page-item active d-none d-sm-block\" aria-current=\"page\">\n      <span class=\"page-link\">\n        2\n        <span class=\"visually-hidden\">(current)</span>\n      </span>\n    </li>\n    <li class=\"page-item d-none d-sm-block\">\n      <a href=\"#\" class=\"page-link\">3</a>\n    </li>\n    <li class=\"page-item d-none d-sm-block\">\n      <a href=\"#\" class=\"page-link\">4</a>\n    </li>\n    <li class=\"page-item d-none d-sm-block\">\n      <a href=\"#\" class=\"page-link\">5</a>\n    </li>\n    <li class=\"page-item\">\n      <a href=\"#\" class=\"page-link\" aria-label=\"Next page\">\n        <i class=\"bx bx-chevron-right mx-n1\"></i>\n      </a>\n    </li>\n  </ul>\n</nav>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Sizing */}
        <section id={"pagination-sizing"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Sizing</h2>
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
              <nav className={"mb-4 pb-2"} aria-label={"Large page navigation"}>
                <ul className={"pagination pagination-lg"}>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"}>
                      <i className={"bx bx-chevron-left ms-n1 me-1"}></i>
                      Prev
                    </a>
                  </li>
                  <li className={"page-item disabled d-sm-none"}>
                    <span className={"page-link text-body"}>2 / 5</span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>1</a>
                  </li>
                  <li className={"page-item active d-none d-sm-block"} aria-current={"page"}>
                    <span className={"page-link"}>2<span className={"visually-hidden"}>(current)</span></span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>3</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>4</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>5</a>
                  </li>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"}>
                      Next
                      <i className={"bx bx-chevron-right me-n1 ms-1"}></i>
                    </a>
                  </li>
                </ul>
              </nav>
              <nav className={"mb-4 pb-2"} aria-label={"Regular page navigation"}>
                <ul className={"pagination"}>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"}>
                      <i className={"bx bx-chevron-left ms-n1 me-1"}></i>
                      Prev
                    </a>
                  </li>
                  <li className={"page-item disabled d-sm-none"}>
                    <span className={"page-link text-body"}>2 / 5</span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>1</a>
                  </li>
                  <li className={"page-item active d-none d-sm-block"} aria-current={"page"}>
                    <span className={"page-link"}>2<span className={"visually-hidden"}>(current)</span></span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>3</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>4</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>5</a>
                  </li>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"}>
                      Next
                      <i className={"bx bx-chevron-right me-n1 ms-1"}></i>
                    </a>
                  </li>
                </ul>
              </nav>
              <nav aria-label={"Small page navigation"}>
                <ul className={"pagination pagination-sm"}>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"}>
                      <i className={"bx bx-chevron-left ms-n1 me-1"}></i>
                      Prev
                    </a>
                  </li>
                  <li className={"page-item disabled d-sm-none"}>
                    <span className={"page-link text-body"}>2 / 5</span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>1</a>
                  </li>
                  <li className={"page-item active d-none d-sm-block"} aria-current={"page"}>
                    <span className={"page-link"}>2<span className={"visually-hidden"}>(current)</span></span>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>3</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>4</a>
                  </li>
                  <li className={"page-item d-none d-sm-block"}>
                    <a className={"page-link"} href={"#"}>5</a>
                  </li>
                  <li className={"page-item"}>
                    <a className={"page-link"} href={"#"}>
                      Next
                      <i className={"bx bx-chevron-right me-n1 ms-1"}></i>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Large size -->\n<nav aria-label=\"...\">\n  <ul class=\"pagination pagination-lg\">\n    ...\n  </ul>\n</nav>\n\n<!-- Regular size -->\n<nav aria-label=\"...\">\n  <ul class=\"pagination\">\n    ...\n  </ul>\n</nav>\n\n<!-- Small size -->\n<nav aria-label=\"...\">\n  <ul class=\"pagination pagination-sm\">\n    ...\n  </ul>\n</nav>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Load more (One-page) */}
        <section id={"pagination-load-more"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Load more (One-page)</h2>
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
              <nav className={"d-md-flex justify-content-between align-items-center text-center text-md-left"} aria-label={"..."}>
                <div className={"d-md-flex align-items-center w-100"}>
                  <span className={"fs-sm opacity-70 me-md-3"}>
                    Showing 12 of 90 products
                  </span>
                  <div className={"progress w-100 my-3 mx-auto mx-md-0"} style={{ "maxWidth": "12rem", "height": "4px" }}>
                    <div className={"progress-bar"} role={"progressbar"} style={{ "width": "18%" }} aria-valuenow={18} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                  <button type={"button"} className={"btn btn-primary shadow-primary btn-sm ms-auto"}>
                    <i className={"bx bx-refresh fs-lg me-1"}></i>
                    Load more products
                  </button>
                </div>
              </nav>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Load more (One-page) pagination example -->\n<nav class=\"d-md-flex justify-content-between align-items-center text-center text-md-left\" aria-label=\"...\">\n  <div class=\"d-md-flex align-items-center w-100\">\n    <span class=\"fs-sm opacity-70 me-md-3\">\n      Showing 12 of 90 products\n    </span>\n    <div class=\"progress w-100 my-3 mx-auto mx-md-0\" style=\"max-width: 12rem; height: 4px;\">\n      <div class=\"progress-bar\" role=\"progressbar\" style=\"width: 18%;\" aria-valuenow=\"18\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n    </div>\n    <button type=\"button\" class=\"btn btn-primary shadow-primary btn-sm ms-auto\">\n      <i class=\"bx bx-refresh fs-lg me-1\"></i>\n      Load more products\n    </button>\n  </div>\n</nav>"}</code></pre>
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
          <a href={"#pagination-default"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Default example</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#pagination-icons"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Prev / next icons only</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#pagination-sizing"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Sizing</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#pagination-load-more"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Load more (One-page)</a>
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
