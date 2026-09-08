import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/toasts.html. Original HTML was not modified. */
export default function Toasts(): JSX.Element {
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
                <a href={"spinners.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Spinners</a>
                <a href={"steps.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Steps</a>
                <a href={"tabs.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tabs</a>
                <a href={"team.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Team</a>
                <a href={"testimonials.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Testimonials / reviews</a>
                <a href={"toasts.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Toasts</a>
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
            <h1 className={"pb-1"}>Toasts</h1>
            <p className={"text-muted fs-lg mb-2"}>Push notifications to your visitors with a toast, a lightweight and easily customizable alert message.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/toasts/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>


        {/* Basic example */}
        <section className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Basic example</h2>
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
              <div className={"toast fade show"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                <div className={"toast-header"}>
                  <div className={"d-inline-block align-middle bg-primary rounded-1 me-2"} style={{ "width": "1.25rem", "height": "1.25rem" }}></div>
                  <h6 className={"fs-sm mb-0 me-auto"}>Silicon</h6>
                  <small className={"fw-bold text-muted"}>11 mins ago</small>
                  <button className={"btn-close ms-2"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                </div>
                <div className={"toast-body"}>Hello, world! This is a toast message.</div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Basic toast example (remove show class to hide toast initially) -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header\">\n    <div class=\"d-inline-block align-middle bg-primary rounded-1 me-2\" style=\"width: 1.25rem; height: 1.25rem;\"></div>\n    <h6 class=\"fs-sm mb-0 me-auto\">Silicon</h6>\n    <small class=\"fw-bold text-muted\">11 mins ago</small>\n    <button type=\"button\" class=\"btn-close ms-2\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body\">Hello, world! This is a toast message.</div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Color variations */}
        <section className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Color variations</h2>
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
              <div className={"row"}>
                <div className={"col-xxl-5 col-sm-6"}>
                  <div className={"toast fade show mb-4"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                    <div className={"toast-header bg-primary text-white"}>
                      <i className={"bx bx-bell fs-lg me-2"}></i>
                      <span className={"me-auto"}>Primary toast</span>
                      <button className={"btn-close btn-close-white ms-2 mb-1"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                    </div>
                    <div className={"toast-body text-primary"}>Hello, world! This is a toast message.</div>
                  </div>
                  <div className={"toast fade show mb-4"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                    <div className={"toast-header bg-secondary"}>
                      <i className={"bx bx-time fs-lg me-2"}></i>
                      <span className={"me-auto"}>Secondary toast</span>
                      <button className={"btn-close ms-2 mb-1"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                    </div>
                    <div className={"toast-body"}>Hello, world! This is a toast message.</div>
                  </div>
                  <div className={"toast fade show mb-4"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                    <div className={"toast-header bg-success text-white"}>
                      <i className={"bx bx-check-circle fs-lg me-2"}></i>
                      <span className={"me-auto"}>Success toast</span>
                      <button className={"btn-close btn-close-white ms-2 mb-1"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                    </div>
                    <div className={"toast-body text-success"}>Hello, world! This is a toast message.</div>
                  </div>
                  <div className={"toast fade show mb-4"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                    <div className={"toast-header bg-danger text-white"}>
                      <i className={"bx bx-block fs-lg me-2"}></i>
                      <span className={"me-auto"}>Danger toast</span>
                      <button className={"btn-close btn-close-white ms-2 mb-1"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                    </div>
                    <div className={"toast-body text-danger"}>Hello, world! This is a toast message.</div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"toast fade show mb-4"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                    <div className={"toast-header bg-warning text-white"}>
                      <i className={"bx bx-error fs-lg me-2"}></i>
                      <span className={"me-auto"}>Warning toast</span>
                      <button className={"btn-close btn-close-white ms-2 mb-1"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                    </div>
                    <div className={"toast-body text-warning"}>Hello, world! This is a toast message.</div>
                  </div>
                  <div className={"toast fade show mb-4"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                    <div className={"toast-header bg-info text-white"}>
                      <i className={"bx bx-info-circle fs-lg me-2"}></i>
                      <span className={"me-auto"}>Info toast</span>
                      <button className={"btn-close btn-close-white ms-2 mb-1"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                    </div>
                    <div className={"toast-body text-info"}>Hello, world! This is a toast message.</div>
                  </div>
                  <div className={"toast fade show mb-4"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                    <div className={"toast-header bg-dark text-white"}>
                      <i className={"bx bx-x-circle fs-lg me-2"}></i>
                      <span className={"me-auto"}>Dark toast</span>
                      <button className={"btn-close btn-close-white ms-2 mb-1"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                    </div>
                    <div className={"toast-body text-dark"}>Hello, world! This is a toast message.</div>
                  </div>
                  <div className={"toast fade show"} role={"alert"} aria-live={"assertive"} aria-atomic={"true"} data-bs-autohide={"false"}>
                    <div className={"toast-header border-0 text-white"} style={{ "backgroundColor": "#69459e" }}>
                      <i className={"bx bx-lock fs-lg me-2"}></i>
                      <span className={"me-auto"}>Custom color toast</span>
                      <button className={"btn-close btn-close-white ms-2 mb-1"} type={"button"} data-bs-dismiss={"toast"} aria-label={"Close"}></button>
                    </div>
                    <div className={"toast-body"} style={{ "color": "#69459e" }}>Hello, world! This is a toast message.</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Remove class show from toast to hide it initially. Remove data-bs-autohide=\"false\" to enable autohide behavior. -->\n                \n<!-- Primary toast -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header bg-primary text-white\">\n    <i class=\"bx bx-bell fs-lg me-2\"></i>\n    <span class=\"me-auto\">Primary toast</span>\n    <button class=\"btn-close btn-close-white ms-2 mb-1\" type=\"button\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body text-primary\">Hello, world! This is a toast message.</div>\n</div>\n\n<!-- Secondary toast -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header bg-secondary\">\n    <i class=\"bx bx-time fs-lg me-2\"></i>\n    <span class=\"me-auto\">Secondary toast</span>\n    <button class=\"btn-close ms-2 mb-1\" type=\"button\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body\">Hello, world! This is a toast message.</div>\n</div>\n\n<!-- Success toast -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header bg-success text-white\">\n    <i class=\"bx bx-check-circle fs-lg me-2\"></i>\n    <span class=\"me-auto\">Success toast</span>\n    <button class=\"btn-close btn-close-white ms-2 mb-1\" type=\"button\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body text-success\">Hello, world! This is a toast message.</div>\n</div>\n\n<!-- Danger toast -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header bg-danger text-white\">\n    <i class=\"bx bx-block fs-lg me-2\"></i>\n    <span class=\"me-auto\">Danger toast</span>\n    <button class=\"btn-close btn-close-white ms-2 mb-1\" type=\"button\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body text-danger\">Hello, world! This is a toast message.</div>\n</div>\n\n<!-- Warning toast -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header bg-warning text-white\">\n    <i class=\"bx bx-error fs-lg me-2\"></i>\n    <span class=\"me-auto\">Warning toast</span>\n    <button class=\"btn-close btn-close-white ms-2 mb-1\" type=\"button\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body text-warning\">Hello, world! This is a toast message.</div>\n</div>\n\n<!-- Info toast -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header bg-info text-white\">\n    <i class=\"bx bx-info-circle fs-lg me-2\"></i>\n    <span class=\"me-auto\">Info toast</span>\n    <button class=\"btn-close btn-close-white ms-2 mb-1\" type=\"button\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body text-info\">Hello, world! This is a toast message.</div>\n</div>\n\n<!-- Dark toast -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header bg-dark text-white\">\n    <i class=\"bx bx-x-circle fs-lg me-2\"></i>\n    <span class=\"me-auto\">Dark toast</span>\n    <button class=\"btn-close btn-close-white ms-2 mb-1\" type=\"button\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body text-dark\">Hello, world! This is a toast message.</div>\n</div>\n\n<!-- Custom color toast -->\n<div class=\"toast fade show\" role=\"alert\" aria-live=\"assertive\" aria-atomic=\"true\" data-bs-autohide=\"false\">\n  <div class=\"toast-header border-0 text-white\" style=\"background-color: #69459e;\">\n    <i class=\"bx bx-lock fs-lg me-2\"></i>\n    <span class=\"me-auto\">Custom color toast</span>\n    <button class=\"btn-close btn-close-white ms-2 mb-1\" type=\"button\" data-bs-dismiss=\"toast\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"toast-body\" style=\"color: #69459e;\">Hello, world! This is a toast message.</div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>
      </div>
    </main>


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
