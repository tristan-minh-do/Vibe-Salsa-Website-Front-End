import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/badges.html. Original HTML was not modified. */
export default function Badges(): JSX.Element {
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
                <a href={"badges.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Badges</a>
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
            <h1 className={"pb-1"}>Badges</h1>
            <p className={"text-muted fs-lg mb-2"}>Small count and labeling component.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/badge/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Background colors */}
        <section id={"badges-colors"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Background colors</h2>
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
              <div className={"mb-2"}>
                <span className={"badge bg-primary me-2 mb-2"}>Primary</span>
                <span className={"badge bg-secondary me-2 mb-2"}>Secondary</span>
                <span className={"badge bg-success me-2 mb-2"}>Success</span>
                <span className={"badge bg-danger me-2 mb-2"}>Danger</span>
                <span className={"badge bg-warning me-2 mb-2"}>Warning</span>
                <span className={"badge bg-info me-2 mb-2"}>Info</span>
                <div className={"d-inline-block me-2 mb-2 pt-1 pb-2 px-2 bg-dark"}>
                  <span className={"badge bg-light"}>Light</span>
                </div>
                <span className={"badge bg-dark me-2 mb-2"}>Dark</span>
              </div>
              <span className={"badge bg-faded-primary text-primary me-2 mb-2"}>Primary</span>
              <span className={"badge bg-faded-success text-success me-2 mb-2"}>Success</span>
              <span className={"badge bg-faded-danger text-danger me-2 mb-2"}>Danger</span>
              <span className={"badge bg-faded-warning text-warning me-2 mb-2"}>Warning</span>
              <span className={"badge bg-faded-info text-info me-2 mb-2"}>Info</span>
              <div className={"d-inline-block me-2 mb-2 pt-1 pb-2 px-2 bg-dark"}>
                <span className={"badge bg-faded-light"}>Light</span>
              </div>
              <span className={"badge bg-faded-dark text-dark me-2 mb-2"}>Dark</span>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary badge -->\n<span class=\"badge bg-primary\">Primary</span>\n\n<!-- Secondary badge -->\n<span class=\"badge bg-secondary\">Secondary</span>\n\n<!-- Success badge -->\n<span class=\"badge bg-success\">Success</span>\n\n<!-- Danger badge -->\n<span class=\"badge bg-danger\">Danger</span>\n\n<!-- Warning badge -->\n<span class=\"badge bg-warning\">Warning</span>\n\n<!-- Info badge -->\n<span class=\"badge bg-info\">Info</span>\n\n<!-- Light badge -->\n<span class=\"badge bg-light\">Light</span>\n\n<!-- Dark badge -->\n<span class=\"badge bg-dark\">Dark</span>\n\n<!-- Primary faded badge -->\n<span class=\"badge bg-faded-primary text-primary\">Primary</span>\n\n<!-- Success faded badge -->\n<span class=\"badge bg-faded-success text-success\">Success</span>\n\n<!-- Danger faded badge -->\n<span class=\"badge bg-faded-danger text-danger\">Danger</span>\n\n<!-- Warning faded badge -->\n<span class=\"badge bg-faded-warning text-warning\">Warning</span>\n\n<!-- Info faded badge -->\n<span class=\"badge bg-faded-info text-info\">Info</span>\n\n<!-- Light faded badge -->\n<span class=\"badge bg-faded-light\">Light</span>\n\n<!-- Dark faded badge -->\n<span class=\"badge bg-faded-dark text-dark\">Dark</span>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Badge with shadow */}
        <section id={"badges-shadow"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Badge with shadow</h2>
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
              <span className={"badge bg-primary shadow-primary me-2 mb-2"}>Primary</span>
              <span className={"badge bg-secondary shadow-secondary me-2 mb-2"}>Secondary</span>
              <span className={"badge bg-success shadow-success me-2 mb-2"}>Success</span>
              <span className={"badge bg-danger shadow-danger me-2 mb-2"}>Danger</span>
              <span className={"badge bg-warning shadow-warning me-2 mb-2"}>Warning</span>
              <span className={"badge bg-info shadow-info me-2 mb-2"}>Info</span>
              <span className={"badge bg-light shadow-secondary me-2 mb-2"}>Light</span>
              <span className={"badge bg-dark shadow-dark me-2 mb-2"}>Dark</span>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary badge with shadow -->\n<span class=\"badge bg-primary shadow-primary\">Primary</span>\n\n<!-- Secondary badge with shadow -->\n<span class=\"badge bg-secondary shadow-secondary\">Secondary</span>\n\n<!-- Success badge with shadow -->\n<span class=\"badge bg-success shadow-success\">Success</span>\n\n<!-- Danger badge with shadow -->\n<span class=\"badge bg-danger shadow-danger\">Danger</span>\n\n<!-- Warning badge with shadow -->\n<span class=\"badge bg-warning shadow-warning\">Warning</span>\n\n<!-- Info badge with shadow -->\n<span class=\"badge bg-info shadow-info\">Info</span>\n\n<!-- Light badge with shadow -->\n<span class=\"badge bg-light shadow-secondary\">Light</span>\n\n<!-- Dark badge with shadow -->\n<span class=\"badge bg-dark shadow-dark\">Dark</span>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Pill badges */}
        <section id={"badges-pill"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Pill badges</h2>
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
              <span className={"badge bg-primary rounded-pill me-2 mb-2"}>Primary</span>
              <span className={"badge bg-secondary rounded-pill me-2 mb-2"}>Secondary</span>
              <span className={"badge bg-success rounded-pill me-2 mb-2"}>Success</span>
              <span className={"badge bg-danger rounded-pill me-2 mb-2"}>Danger</span>
              <span className={"badge bg-warning rounded-pill me-2 mb-2"}>Warning</span>
              <span className={"badge bg-info rounded-pill me-2 mb-2"}>Info</span>
              <div className={"d-inline-block me-2 mb-2 pt-1 pb-2 px-2 bg-dark"}>
                <span className={"badge bg-light rounded-pill"}>Light</span>
              </div>
              <span className={"badge bg-dark rounded-pill me-2 mb-2"}>Dark</span>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary badge -->\n<span class=\"badge bg-primary rounded-pill\">Primary</span>\n\n<!-- Secondary badge -->\n<span class=\"badge bg-secondary rounded-pill\">Secondary</span>\n\n<!-- Success badge -->\n<span class=\"badge bg-success rounded-pill\">Success</span>\n\n<!-- Danger badge -->\n<span class=\"badge bg-danger rounded-pill\">Danger</span>\n\n<!-- Warning badge -->\n<span class=\"badge bg-warning rounded-pill\">Warning</span>\n\n<!-- Info badge -->\n<span class=\"badge bg-info rounded-pill\">Info</span>\n\n<!-- Light badge -->\n<span class=\"badge bg-light rounded-pill\">Light</span>\n\n<!-- Dark badge -->\n<span class=\"badge bg-dark rounded-pill\">Dark</span>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Inside heading */}
        <section id={"badges-heading"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Inside heading</h2>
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
              <h1>Example heading <span className={"badge bg-secondary ms-1"}>New</span></h1>
              <h2>Example heading <span className={"badge bg-secondary ms-1"}>New</span></h2>
              <h3>Example heading <span className={"badge bg-secondary ms-1"}>New</span></h3>
              <h4>Example heading <span className={"badge bg-secondary ms-1"}>New</span></h4>
              <h5>Example heading <span className={"badge bg-secondary ms-1"}>New</span></h5>
              <h6>Example heading <span className={"badge bg-secondary ms-1"}>New</span></h6>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<h1>Example heading <span class=\"badge bg-secondary ms-1\">New</span></h1>\n<h2>Example heading <span class=\"badge bg-secondary ms-1\">New</span></h2>\n<h3>Example heading <span class=\"badge bg-secondary ms-1\">New</span></h3>\n<h4>Example heading <span class=\"badge bg-secondary ms-1\">New</span></h4>\n<h5>Example heading <span class=\"badge bg-secondary ms-1\">New</span></h5>\n<h6>Example heading <span class=\"badge bg-secondary ms-1\">New</span></h6>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Inside button */}
        <section id={"badges-button"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Inside button</h2>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview5"} role={"tabpanel"}>
              <button className={"btn btn-info me-3 my-2"} type={"button"}>
                Notifications 
                <span className={"badge bg-light ms-2"}>4</span>
              </button>
              <button className={"btn rounded-pill btn-dark me-3 my-2"} type={"button"}>
                Profile 
                <span className={"badge rounded-pill bg-danger ms-2"}>9</span>
              </button>
              <button className={"btn btn-outline-secondary me-3 my-2"} type={"button"}>
                Messages 
                <span className={"badge bg-faded-success text-success ms-2"}>18</span>
              </button>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Button + badge -->\n<button class=\"btn btn-info\" type=\"button\">\n  Notifications \n  <span class=\"badge bg-light ms-2\">4</span>\n</button>\n  \n<!-- Pill button + pill badge -->\n<button class=\"btn rounded-pill btn-dark\" type=\"button\">\n  Profile \n  <span class=\"badge rounded-pill bg-danger ms-2\">9</span>\n</button>\n\n<!-- Button + faded badge -->\n<button class=\"btn btn-outline-secondary\" type=\"button\">\n  Messages \n  <span class=\"badge bg-faded-success text-success ms-2\">18</span>\n</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Inside list group */}
        <section id={"badges-list-group"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Inside list group</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview6"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview6"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html6"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html6"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview6"} role={"tabpanel"}>
              <div className={"list-group"} style={{ "maxWidth": "27rem" }}>
                <a className={"list-group-item list-group-item-action d-flex justify-content-between align-items-center"} href={"#"}>
                  Messages
                  <span className={"badge rounded-pill bg-info"}>14</span>
                </a>
                <a className={"list-group-item list-group-item-action d-flex justify-content-between align-items-center"} href={"#"}>
                  Orders
                  <span className={"badge rounded-pill bg-warning"}>2</span>
                </a>
                <a className={"list-group-item list-group-item-action d-flex justify-content-between align-items-center"} href={"#"}>
                  Favourites
                  <span className={"badge rounded-pill bg-danger"}>6</span>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Badges inside list group -->\n<div class=\"list-group\">\n  <a href=\"#\" class=\"list-group-item list-group-item-action d-flex justify-content-between align-items-center\">\n    Messages\n    <span class=\"badge rounded-pill bg-info\">14</span>\n  </a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action d-flex justify-content-between align-items-center\">\n    Orders\n    <span class=\"badge rounded-pill bg-warning\">2</span>\n  </a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action d-flex justify-content-between align-items-center\">\n    Favourites\n    <span class=\"badge rounded-pill bg-danger\">6</span>\n  </a>\n</div>"}</code></pre>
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
          <a href={"#badges-colors"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Background colors</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#badges-shadow"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Badge with shadow</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#badges-pill"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Pill badges</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#badges-heading"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Inside heading</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#badges-button"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Inside button</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#badges-list-group"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Inside list group</a>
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
