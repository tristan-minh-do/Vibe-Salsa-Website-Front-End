import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/spinners.html. Original HTML was not modified. */
export default function Spinners(): JSX.Element {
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
                <a href={"pagination.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pagination</a>
                <a href={"parallax.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Parallax</a>
                <a href={"pills.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pills</a>
                <a href={"placeholders.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Placeholders</a>
                <a href={"popovers.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Popovers</a>
                <a href={"portfolio-components.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Portfolio components</a>
                <a href={"pricing.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pricing</a>
                <a href={"progress-bars.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Progress bars</a>
                <a href={"social-buttons.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Social buttons</a>
                <a href={"spinners.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Spinners</a>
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
            <h1 className={"pb-1"}>Spinners</h1>
            <p className={"text-muted fs-lg mb-2"}>Indicate the loading state of a component or page.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/spinners/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Border spinner */}
        <section id={"spinners-border"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Border spinner</h2>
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
              <div className={"spinner-border m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-border text-muted m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-border text-primary m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-border text-accent m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-border text-secondary m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-border text-success m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-border text-danger m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-border text-warning m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-border text-info m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"d-inline-block bg-dark mx-2"}>
                <div className={"spinner-border text-light my-2 mx-3"} role={"status"}>
                  <span className={"visually-hidden"}>Loading...</span>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Dark (default) spinner -->\n<div class=\"spinner-border\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Gray spinner -->\n<div class=\"spinner-border text-muted\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Primary spinner -->\n<div class=\"spinner-border text-primary\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Accent spinner -->\n<div class=\"spinner-border text-accent\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Secondary spinner -->\n<div class=\"spinner-border text-secondary\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Success spinner -->\n<div class=\"spinner-border text-success\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Danger spinner -->\n<div class=\"spinner-border text-danger\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Warning spinner -->\n<div class=\"spinner-border text-warning\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Info spinner -->\n<div class=\"spinner-border text-info\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Light spinner -->\n<div class=\"spinner-border text-light\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Growing spinner */}
        <section id={"spinners-growing"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Growing spinner</h2>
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
              <div className={"spinner-grow m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-grow text-muted m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-grow text-primary m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-grow text-accent m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-grow text-secondary m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-grow text-success m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-grow text-danger m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-grow text-warning m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"spinner-grow text-info m-2"} role={"status"}>
                <span className={"visually-hidden"}>Loading...</span>
              </div>
              <div className={"d-inline-block bg-dark mx-2"}>
                <div className={"spinner-grow text-light my-2 mx-3"} role={"status"}>
                  <span className={"visually-hidden"}>Loading...</span>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Dark (default) spinner -->\n<div class=\"spinner-grow\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Gray spinner -->\n<div class=\"spinner-grow text-muted\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Primary spinner -->\n<div class=\"spinner-grow text-primary\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Accent spinner -->\n<div class=\"spinner-grow text-accent\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Secondary spinner -->\n<div class=\"spinner-grow text-secondary\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Success spinner -->\n<div class=\"spinner-grow text-success\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Danger spinner -->\n<div class=\"spinner-grow text-danger\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Warning spinner -->\n<div class=\"spinner-grow text-warning\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Info spinner -->\n<div class=\"spinner-grow text-info\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Light spinner -->\n<div class=\"spinner-grow text-light\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Size */}
        <section id={"spinners-size"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Size</h2>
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
              <div className={"d-inline-block align-middle me-2"}>
                <div className={"spinner-border spinner-border-sm m-2"} role={"status"}><span className={"visually-hidden"}>Loading...</span></div>
                <div className={"spinner-grow spinner-grow-sm m-2"} role={"status"}><span className={"visually-hidden"}>Loading...</span></div>
              </div>
              <div className={"d-inline-block align-middle me-2"}>
                <div className={"spinner-border m-2"} role={"status"}><span className={"visually-hidden"}>Loading...</span></div>
                <div className={"spinner-grow m-2"} role={"status"}><span className={"visually-hidden"}>Loading...</span></div>
              </div>
              <div className={"d-inline-block align-middle"}>
                <div className={"spinner-border m-2"} style={{ "width": "3.5rem", "height": "3.5rem" }} role={"status"}><span className={"visually-hidden"}>Loading...</span></div>
                <div className={"spinner-grow m-2"} style={{ "width": "3.5rem", "height": "3.5rem" }} role={"status"}><span className={"visually-hidden"}>Loading...</span></div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Small border spinner -->\n<div class=\"spinner-border spinner-border-sm\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Small growing spinner -->\n<div class=\"spinner-grow spinner-grow-sm\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Default size border spinner -->\n<div class=\"spinner-border\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Default size growing spinner -->\n<div class=\"spinner-grow\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Custom size border spinner -->\n<div class=\"spinner-border\" style=\"width: 3.5rem; height: 3.5rem;\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>\n\n<!-- Custom size growing spinner -->\n<div class=\"spinner-grow\" style=\"width: 3.5rem; height: 3.5rem;\" role=\"status\">\n  <span class=\"visually-hidden\">Loading...</span>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Inside button */}
        <section id={"spinners-button"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Inside button</h2>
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
              <button className={"btn btn-primary btn-icon pe-none me-1 my-1"} type={"button"} aria-label={"Loading..."}>
                <span className={"spinner-border spinner-border-sm"} role={"status"} aria-hidden={"true"}></span>
              </button>
              <button className={"btn btn-primary pe-none me-3 my-1"} type={"button"}>
                <span className={"spinner-border spinner-border-sm me-2"} role={"status"} aria-hidden={"true"}></span>
                Loading...
              </button>
              <button className={"btn btn-secondary btn-icon pe-none me-1 my-1"} type={"button"} aria-label={"Loading..."}>
                <span className={"spinner-grow spinner-grow-sm"} role={"status"} aria-hidden={"true"}></span>
              </button>
              <button className={"btn btn-secondary pe-none my-1"} type={"button"}>
                <span className={"spinner-grow spinner-grow-sm me-2"} role={"status"} aria-hidden={"true"}></span>
                Loading...
              </button>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary button with border spinner -->\n<button type=\"button\" class=\"btn btn-primary btn-icon pe-none\" aria-label=\"Loading...\">\n  <span class=\"spinner-border spinner-border-sm\" role=\"status\" aria-hidden=\"true\"></span>\n</button>\n\n<!-- Primary button with border spinner and text -->\n<button type=\"button\" class=\"btn btn-primary pe-none\">\n  <span class=\"spinner-border spinner-border-sm me-2\" role=\"status\" aria-hidden=\"true\"></span>\n  Loading...\n</button>\n\n<!-- Secondary button with growing spinner -->\n<button type=\"button\" class=\"btn btn-secondary btn-icon pe-none\" aria-label=\"Loading...\">\n  <span class=\"spinner-grow spinner-grow-sm\" role=\"status\" aria-hidden=\"true\"></span>\n</button>\n\n<!-- Secondary button with growing spinner and text -->\n<button type=\"button\" class=\"btn btn-secondary pe-none\">\n  <span class=\"spinner-grow spinner-grow-sm me-2\" role=\"status\" aria-hidden=\"true\"></span>\n  Loading...\n</button>"}</code></pre>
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
          <a href={"#spinners-border"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Border spinner</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#spinners-growing"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Growing spinner</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#spinners-size"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Size</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#spinners-button"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Inside button</a>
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
