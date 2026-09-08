import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/dropdowns.html. Original HTML was not modified. */
export default function Dropdowns(): JSX.Element {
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
                <a href={"dropdowns.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Dropdowns</a>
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
            <h1 className={"pb-1"}>Dropdowns</h1>
            <p className={"text-muted fs-lg mb-2"}>Toggle contextual overlays for displaying lists of links or other content.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/dropdowns/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Static examples */}
        <section id={"dropdowns-static"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Static examples</h2>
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
              <div className={"dropdown-menu d-inline-block align-top me-4 mt-2 mb-3"} style={{ "position": "static", "width": "13rem" }}>
                <a className={"dropdown-item"} href={"#"}>Regular link</a>
                <a className={"dropdown-item"} href={"#"}>Another regular link</a>
                <a className={"dropdown-item active"} href={"#"}>Active link</a>
                <a className={"dropdown-item disabled"} href={"#"}>Disabled link</a>
              </div>
              <div className={"dropdown-menu d-inline-block align-top me-4 mt-2 mb-3"} style={{ "position": "static", "width": "13rem" }}>
                <h6 className={"dropdown-header"}>Dropdown header</h6>
                <a className={"dropdown-item"} href={"#"}>Action</a>
                <a className={"dropdown-item"} href={"#"}>Another action</a>
                <hr className={"dropdown-divider"} />
                <a className={"dropdown-item"} href={"#"}>Separated link</a>
              </div>
              <div className={"dropdown-menu d-inline-block align-top me-4 mt-2 mb-3"} style={{ "position": "static", "width": "13rem" }}>
                <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                  <i className={"bx bx-home-alt opacity-70 me-2"}></i>
                  Home
                  <span className={"badge rounded-pill bg-secondary ms-2"}>2</span>
                </a>
                <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                  <i className={"bx bx-user opacity-70 me-2"}></i>
                  Profile
                  <span className={"badge rounded-pill bg-danger ms-2"}>3</span>
                </a>
                <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                  <i className={"bx bx-message opacity-70 me-2"}></i>
                  Messages
                  <span className={"badge rounded-pill bg-success ms-2"}>5</span>
                </a>
                <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                  <i className={"bx bx-cog opacity-70 me-2"}></i>
                  Settings
                  <span className={"badge rounded-pill bg-warning ms-2"}>1</span>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Basic dropdown -->\n<div class=\"dropdown-menu\">\n  <a class=\"dropdown-item\" href=\"#\">Regular link</a>\n  <a class=\"dropdown-item\" href=\"#\">Another regular link</a>\n  <a class=\"dropdown-item active\" href=\"#\">Active link</a>\n  <a class=\"dropdown-item disabled\" href=\"#\">Disabled link</a>\n</div>\n\n<!-- Dropdown with header and divider -->\n<div class=\"dropdown-menu\">\n  <h6 class=\"dropdown-header\">Dropdown header</h6>\n  <a class=\"dropdown-item\" href=\"#\">Action</a>\n  <a class=\"dropdown-item\" href=\"#\">Another action</a>\n  <hr class=\"dropdown-divider\">\n  <a class=\"dropdown-item\" href=\"#\">Separated link</a>\n</div>\n\n<!-- Dropdown with icons and badges -->\n<div class=\"dropdown-menu\">\n  <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n    <i class=\"bx bx-home-alt opacity-70 me-2\"></i>\n    Home\n    <span class=\"badge rounded-pill bg-secondary ms-2\">2</span>\n  </a>\n  <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n    <i class=\"bx bx-user opacity-70 me-2\"></i>\n    Profile\n    <span class=\"badge rounded-pill bg-danger ms-2\">3</span>\n  </a>\n  <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n    <i class=\"bx bx-message opacity-70 me-2\"></i>\n    Messages\n    <span class=\"badge rounded-pill bg-success ms-2\">5</span>\n  </a>\n  <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n    <i class=\"bx bx-cog opacity-70 me-2\"></i>\n    Settings\n    <span class=\"badge rounded-pill bg-warning ms-2\">1</span>\n  </a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Dark dropdowns */}
        <section id={"dropdowns-dark"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Dark dropdowns</h2>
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
              <div className={"dropdown-menu dropdown-menu-dark d-inline-block align-top me-4 mt-2 mb-3"} style={{ "position": "static", "width": "13rem" }}>
                <a className={"dropdown-item"} href={"#"}>Regular link</a>
                <a className={"dropdown-item"} href={"#"}>Another regular link</a>
                <a className={"dropdown-item active"} href={"#"}>Active link</a>
                <a className={"dropdown-item disabled"} href={"#"}>Disabled link</a>
              </div>
              <div className={"dropdown-menu dropdown-menu-dark d-inline-block align-top me-4 mt-2 mb-3"} style={{ "position": "static", "width": "13rem" }}>
                <h6 className={"dropdown-header"}>Dropdown header</h6>
                <a className={"dropdown-item"} href={"#"}>Action</a>
                <a className={"dropdown-item"} href={"#"}>Another action</a>
                <hr className={"dropdown-divider"} />
                <a className={"dropdown-item"} href={"#"}>Separated link</a>
              </div>
              <div className={"dropdown-menu dropdown-menu-dark d-inline-block align-top me-4 mt-2 mb-3"} style={{ "position": "static", "width": "13rem" }}>
                <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                  <i className={"bx bx-home-alt opacity-70 me-2"}></i>
                  Home
                  <span className={"badge rounded-pill bg-secondary ms-2"}>2</span>
                </a>
                <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                  <i className={"bx bx-user opacity-70 me-2"}></i>
                  Profile
                  <span className={"badge rounded-pill bg-danger ms-2"}>3</span>
                </a>
                <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                  <i className={"bx bx-message opacity-70 me-2"}></i>
                  Messages
                  <span className={"badge rounded-pill bg-success ms-2"}>5</span>
                </a>
                <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                  <i className={"bx bx-cog opacity-70 me-2"}></i>
                  Settings
                  <span className={"badge rounded-pill bg-warning ms-2"}>1</span>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Basic dark dropdown -->\n<div class=\"dropdown-menu dropdown-menu-dark\">\n  <a class=\"dropdown-item\" href=\"#\">Regular link</a>\n  <a class=\"dropdown-item\" href=\"#\">Another regular link</a>\n  <a class=\"dropdown-item active\" href=\"#\">Active link</a>\n  <a class=\"dropdown-item disabled\" href=\"#\">Disabled link</a>\n</div>\n\n<!-- Dark dropdown with header and divider -->\n<div class=\"dropdown-menu dropdown-menu-dark\">\n  <h6 class=\"dropdown-header\">Dropdown header</h6>\n  <a class=\"dropdown-item\" href=\"#\">Action</a>\n  <a class=\"dropdown-item\" href=\"#\">Another action</a>\n  <hr class=\"dropdown-divider\">\n  <a class=\"dropdown-item\" href=\"#\">Separated link</a>\n</div>\n\n<!-- Dark dropdown with icons and badges -->\n<div class=\"dropdown-menu dropdown-menu-dark\">\n  <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n    <i class=\"bx bx-home-alt opacity-70 me-2\"></i>\n    Home\n    <span class=\"badge rounded-pill bg-secondary ms-2\">2</span>\n  </a>\n  <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n    <i class=\"bx bx-user opacity-70 me-2\"></i>\n    Profile\n    <span class=\"badge rounded-pill bg-danger ms-2\">3</span>\n  </a>\n  <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n    <i class=\"bx bx-message opacity-70 me-2\"></i>\n    Messages\n    <span class=\"badge rounded-pill bg-success ms-2\">5</span>\n  </a>\n  <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n    <i class=\"bx bx-cog opacity-70 me-2\"></i>\n    Settings\n    <span class=\"badge rounded-pill bg-warning ms-2\">1</span>\n  </a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Forms inside dropdown */}
        <section id={"dropdowns-forms"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Forms inside dropdown</h2>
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
              <div className={"dropdown-menu d-block"} style={{ "position": "static", "width": "20rem" }}>
                <form className={"p-4"} autoComplete={"off"}>
                  <div className={"mb-4"}>
                    <label className={"form-label"} htmlFor={"exampleDropdownFormEmail"}>Email address</label>
                    <input className={"form-control"} type={"email"} id={"exampleDropdownFormEmail"} placeholder={"email@example.com"} required />
                  </div>
                  <div className={"mb-4"}>
                    <label className={"form-label"} htmlFor={"exampleDropdownFormPassword"}>Password</label>
                    <input className={"form-control"} type={"password"} id={"exampleDropdownFormPassword"} placeholder={"Password"} required />
                  </div>
                  <div className={"mb-4"}>
                    <div className={"form-check"}>
                      <input className={"form-check-input"} type={"checkbox"} id={"dropdownCheck"} />
                      <label className={"form-check-label"} htmlFor={"dropdownCheck"}>Remember me</label>
                    </div>
                  </div>
                  <button className={"btn btn-primary"} type={"submit"}>Sign In</button>
                </form>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Forms inside dropdown -->\n<div class=\"dropdown-menu\" style=\"width: 20rem;\">\n  <form class=\"p-4\">\n    <div class=\"mb-4\">\n      <label for=\"exampleDropdownFormEmail\" class=\"form-label\">Email address</label>\n      <input type=\"email\" class=\"form-control\" id=\"exampleDropdownFormEmail\" placeholder=\"email@example.com\" required>\n    </div>\n    <div class=\"mb-4\">\n      <label for=\"exampleDropdownFormPassword\" class=\"form-label\">Password</label>\n      <input type=\"password\" class=\"form-control\" id=\"exampleDropdownFormPassword\" placeholder=\"Password\" required>\n    </div>\n    <div class=\"mb-4\">\n      <div class=\"form-check\">\n        <input type=\"checkbox\" class=\"form-check-input\" id=\"dropdownCheck\">\n        <label for=\"dropdownCheck\" class=\"form-check-label\">Remember me</label>\n      </div>\n    </div>\n    <button type=\"submit\" class=\"btn btn-primary\">Sign In</button>\n  </form>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Directions */}
        <section id={"dropdowns-directions"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Directions</h2>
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
              <div className={"btn-group dropdown d-inline-block my-1 me-2"}>
                <button className={"btn btn-outline-secondary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>Dropdown</button>
                <div className={"dropdown-menu my-1"}>
                  <a className={"dropdown-item"} href={"#"}>Action</a>
                  <a className={"dropdown-item"} href={"#"}>Another action</a>
                  <hr className={"dropdown-divider"} />
                  <a className={"dropdown-item"} href={"#"}>Something else here</a>
                </div>
              </div>
              <div className={"btn-group dropup d-inline-block my-1 me-2"}>
                <button className={"btn btn-outline-secondary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>Dropup</button>
                <div className={"dropdown-menu my-1"}>
                  <a className={"dropdown-item"} href={"#"}>Action</a>
                  <a className={"dropdown-item"} href={"#"}>Another action</a>
                  <hr className={"dropdown-divider"} />
                  <a className={"dropdown-item"} href={"#"}>Something else here</a>
                </div>
              </div>
              <div className={"btn-group dropend d-inline-block my-1 me-2"}>
                <button className={"btn btn-outline-secondary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>Dropend</button>
                <div className={"dropdown-menu mx-1"}>
                  <a className={"dropdown-item"} href={"#"}>Action</a>
                  <a className={"dropdown-item"} href={"#"}>Another action</a>
                  <hr className={"dropdown-divider"} />
                  <a className={"dropdown-item"} href={"#"}>Something else here</a>
                </div>
              </div>
              <div className={"btn-group dropstart d-inline-block my-1 me-2"}>
                <button className={"btn btn-outline-secondary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>Dropstart</button>
                <div className={"dropdown-menu mx-1"}>
                  <a className={"dropdown-item"} href={"#"}>Action</a>
                  <a className={"dropdown-item"} href={"#"}>Another action</a>
                  <hr className={"dropdown-divider"} />
                  <a className={"dropdown-item"} href={"#"}>Something else here</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Dropdown -->\n<div class=\"btn-group dropdown\">\n  <button type=\"button\" class=\"btn btn-outline-secondary dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n    Dropdown\n  </button>\n  <div class=\"dropdown-menu my-1\">\n    <a href=\"#\" class=\"dropdown-item\">Action</a>\n    <a href=\"#\" class=\"dropdown-item\">Another action</a>\n    <div class=\"dropdown-divider\"></div>\n    <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n  </div>\n</div>\n\n<!-- Dropup -->\n<div class=\"btn-group dropup\">\n  <button type=\"button\" class=\"btn btn-outline-secondary dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n    Dropup\n  </button>\n  <div class=\"dropdown-menu my-1\">\n    <a href=\"#\" class=\"dropdown-item\">Action</a>\n    <a href=\"#\" class=\"dropdown-item\">Another action</a>\n    <hr class=\"dropdown-divider\">\n    <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n  </div>\n</div>\n\n<!-- Dropend -->\n<div class=\"btn-group dropend\">\n  <button type=\"button\" class=\"btn btn-outline-secondary dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n    Dropend\n  </button>\n  <div class=\"dropdown-menu mx-1\">\n    <a href=\"#\" class=\"dropdown-item\">Action</a>\n    <a href=\"#\" class=\"dropdown-item\">Another action</a>\n    <hr class=\"dropdown-divider\">\n    <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n  </div>\n</div>\n\n<!-- Dropstart -->\n<div class=\"btn-group dropstart\">\n  <button type=\"button\" class=\"btn btn-outline-secondary dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n    Dropstart\n  </button>\n  <div class=\"dropdown-menu mx-1\">\n    <a href=\"#\" class=\"dropdown-item\">Action</a>\n    <a href=\"#\" class=\"dropdown-item\">Another action</a>\n    <hr class=\"dropdown-divider\">\n    <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Menu alignment */}
        <section id={"dropdowns-alignment"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Menu alignment</h2>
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
              <div className={"btn-group dropdown d-inline-block my-1"}>
                <button className={"btn btn-primary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>Right-aligned menu example</button>
                <div className={"dropdown-menu dropdown-menu-end my-1"}><a className={"dropdown-item"} href={"#"}>Action</a><a className={"dropdown-item"} href={"#"}>Another action</a>
                  <div className={"dropdown-divider"}></div><a className={"dropdown-item"} href={"#"}>Something else here</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Dropdown -->\n<div class=\"btn-group dropdown\">\n  <button type=\"button\" class=\"btn btn-primary dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n    Right-aligned menu example\n  </button>\n  <div class=\"dropdown-menu dropdown-menu-end my-1\">\n    <a href=\"#\" class=\"dropdown-item\">Action</a>\n    <a href=\"#\" class=\"dropdown-item\">Another action</a>\n    <div class=\"dropdown-divider\"></div>\n    <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Split button */}
        <section id={"dropdowns-split-button"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Split button</h2>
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
              <div className={"btn-group me-2 my-1"}>
                <button className={"btn btn-primary"} type={"button"}>Button</button>
                <button className={"btn btn-primary dropdown-toggle dropdown-toggle-split"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>
                  <span className={"visually-hidden"}>Toggle dropdown</span>
                </button>
                <div className={"dropdown-menu my-1"}>
                  <a className={"dropdown-item"} href={"#"}>Action</a>
                  <a className={"dropdown-item"} href={"#"}>Another action</a>
                  <hr className={"dropdown-divider"} />
                  <a className={"dropdown-item"} href={"#"}>Something else here</a>
                </div>
              </div>
              <div className={"btn-group my-1"}>
                <button className={"btn btn-outline-primary"} type={"button"}>Button</button>
                <button className={"btn btn-outline-primary dropdown-toggle dropdown-toggle-split"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>
                  <span className={"visually-hidden"}>Toggle dropdown</span>
                </button>
                <div className={"dropdown-menu my-1"}>
                  <a className={"dropdown-item"} href={"#"}>Action</a>
                  <a className={"dropdown-item"} href={"#"}>Another action</a>
                  <hr className={"dropdown-divider"} />
                  <a className={"dropdown-item"} href={"#"}>Something else here</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Solid split button -->\n<div class=\"btn-group\">\n  <button type=\"button\" class=\"btn btn-primary\">Button</button>\n  <button type=\"button\" class=\"btn btn-primary dropdown-toggle dropdown-toggle-split\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n    <span class=\"visually-hidden\">Toggle dropdown</span>\n  </button>\n  <div class=\"dropdown-menu my-1\">\n    ...\n  </div>\n</div>\n\n<!-- Outline split button -->\n<div class=\"btn-group\">\n  <button type=\"button\" class=\"btn btn-outline-primary\">Button</button>\n  <button type=\"button\" class=\"btn btn-outline-primary dropdown-toggle dropdown-toggle-split\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n    <span class=\"visually-hidden\">Toggle dropdown</span>\n  </button>\n  <div class=\"dropdown-menu my-1\">\n    ...\n  </div>\n</div>"}</code></pre>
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
          <a href={"#dropdowns-static"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Static examples</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#dropdowns-dark"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Dark dropdowns</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#dropdowns-forms"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Forms inside dropdown</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#dropdowns-directions"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Directions</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#dropdowns-alignment"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Menu alignment</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#dropdowns-split-button"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Split button</a>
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
