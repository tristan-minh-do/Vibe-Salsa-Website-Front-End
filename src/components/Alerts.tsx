import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/alerts.html. Original HTML was not modified. */
export default function Alerts(): JSX.Element {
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
                <a href={"alerts.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Alerts</a>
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
            <h1 className={"pb-1"}>Alerts</h1>
            <p className={"text-muted fs-lg mb-2"}>Provide contextual feedback messages for typical user actions.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/alerts/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Basic example */}
        <section id={"alerts-basic"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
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
              <div className={"alert alert-primary"} role={"alert"}>A simple primary alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.</div>
              <div className={"alert alert-secondary"} role={"alert"}>A simple secondary alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.</div>
              <div className={"alert alert-success"} role={"alert"}>A simple success alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.</div>
              <div className={"alert alert-danger"} role={"alert"}>A simple danger alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.</div>
              <div className={"alert alert-warning"} role={"alert"}>A simple warning alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.</div>
              <div className={"alert alert-info"} role={"alert"}>A simple info alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.</div>
              <div className={"alert alert-light"} role={"alert"}>A simple light alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.</div>
              <div className={"alert alert-dark mb-0"} role={"alert"}>A simple dark alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.</div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary alert -->\n<div class=\"alert alert-primary\" role=\"alert\">\n  A simple primary alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\n</div>\n\n<!-- Secondary alert -->\n<div class=\"alert alert-secondary\" role=\"alert\">\n  A simple secondary alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\n</div>\n\n<!-- Success alert -->\n<div class=\"alert alert-success\" role=\"alert\">\n  A simple success alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\n</div>\n\n<!-- Danger alert -->\n<div class=\"alert alert-danger\" role=\"alert\">\n  A simple danger alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\n</div>\n\n<!-- Warning alert -->\n<div class=\"alert alert-warning\" role=\"alert\">\n  A simple warning alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\n</div>\n\n<!-- Info alert -->\n<div class=\"alert alert-info\" role=\"alert\">\n  A simple info alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\n</div>\n\n<!-- Light alert -->\n<div class=\"alert alert-light\" role=\"alert\">\n  A simple light alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\n</div>\n\n<!-- Dark alert -->\n<div class=\"alert alert-dark\" role=\"alert\">\n  A simple dark alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Alert with icon */}
        <section id={"alerts-icon"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Alert with icon</h2>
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
              <div className={"alert d-flex alert-primary"} role={"alert"}>
                <i className={"bx bx-bell lead me-3"}></i>
                <div>
                  A simple primary alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.
                </div>
              </div>
              <div className={"alert d-flex alert-secondary"} role={"alert"}>
                <i className={"bx bx-time lead me-3"}></i>
                <div>
                  A simple secondary alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.
                </div>
              </div>
              <div className={"alert d-flex alert-success"} role={"alert"}>
                <i className={"bx bx-check-circle lead me-3"}></i>
                <div>
                  A simple success alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.
                </div>
              </div>
              <div className={"alert d-flex alert-danger"} role={"alert"}>
                <i className={"bx bx-block lead me-3"}></i>
                <div>
                  A simple danger alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.
                </div>
              </div>
              <div className={"alert d-flex alert-warning"} role={"alert"}>
                <i className={"bx bx-error lead me-3"}></i>
                <div>
                  A simple warning alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.
                </div>
              </div>
              <div className={"alert d-flex alert-info"} role={"alert"}>
                <i className={"bx bx-info-circle lead me-3"}></i>
                <div>
                  A simple info alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.
                </div>
              </div>
              <div className={"alert d-flex alert-light"} role={"alert"}>
                <i className={"bx bx-lock-open lead me-3"}></i>
                <div>
                  A simple light alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.
                </div>
              </div>
              <div className={"alert d-flex alert-dark mb-0"} role={"alert"}>
                <i className={"bx bx-x-circle lead me-3"}></i>
                <div>
                  A simple dark alert with <a href={"#"} className={"alert-link"}>an example link</a>. Give it a click if you like.
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary alert -->\n<div class=\"alert d-flex alert-primary\" role=\"alert\">\n  <i class=\"bx bx-bell lead me-3\"></i>\n  <div>\n    A simple primary alert with <a href='#' class='alert-link'>an example link</a>. Give it a click if you like.\n  </div>\n</div>\n\n<!-- Secondary alert -->\n<div class=\"alert d-flex alert-secondary\" role=\"alert\">\n  <i class=\"bx bx-time lead me-3\"></i>\n  <div>\n    A simple secondary alert with <a href='#' class='alert-link'>an example link</a>. Give it a click if you like.\n  </div>\n</div>\n\n<!-- Success alert -->\n<div class=\"alert d-flex alert-success\" role=\"alert\">\n  <i class=\"bx bx-check-circle lead me-3\"></i>\n  <div>\n    A simple success alert with <a href='#' class='alert-link'>an example link</a>. Give it a click if you like.\n  </div>\n</div>\n\n<!-- Danger alert -->\n<div class=\"alert d-flex alert-danger\" role=\"alert\">\n  <i class=\"bx bx-block lead me-3\"></i>\n  <div>\n    A simple danger alert with <a href='#' class='alert-link'>an example link</a>. Give it a click if you like.\n  </div>\n</div>\n\n<!-- Warning alert -->\n<div class=\"alert d-flex alert-warning\" role=\"alert\">\n  <i class=\"bx bx-error lead me-3\"></i>\n  <div>\n    A simple warning alert with <a href='#' class='alert-link'>an example link</a>. Give it a click if you like.\n  </div>\n</div>\n\n<!-- Info alert -->\n<div class=\"alert d-flex alert-info\" role=\"alert\">\n  <i class=\"bx bx-info-circle lead me-3\"></i>\n  <div>\n    A simple info alert with <a href='#' class='alert-link'>an example link</a>. Give it a click if you like.\n  </div>\n</div>\n\n<!-- Light alert -->\n<div class=\"alert d-flex alert-light\" role=\"alert\">\n  <i class=\"bx bx-lock-open lead me-3\"></i>\n  <div>\n    A simple light alert with <a href='#' class='alert-link'>an example link</a>. Give it a click if you like.\n  </div>\n</div>\n\n<!-- Dark alert -->\n<div class=\"alert d-flex alert-dark\" role=\"alert\">\n  <i class=\"bx bx-x-circle lead me-3\"></i>\n  <div>\n    A simple dark alert with <a href='#' class='alert-link'>an example link</a>. Give it a click if you like.\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Dismissible alerts */}
        <section id={"alerts-dismissible"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Dismissible alerts</h2>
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
              <div className={"alert alert-primary alert-dismissible fade show"} role={"alert"}>
                <span className={"fw-bold"}>Primary alert:</span> Dismiss me by clicking the close button on the right.
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"alert"} aria-label={"Close"}></button>
              </div>
              <div className={"alert alert-secondary alert-dismissible fade show"} role={"alert"}>
                <span className={"fw-bold"}>Secondary alert:</span> Dismiss me by clicking the close button on the right.
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"alert"} aria-label={"Close"}></button>
              </div>
              <div className={"alert alert-success alert-dismissible fade show"} role={"alert"}>
                <span className={"fw-bold"}>Success alert:</span> Dismiss me by clicking the close button on the right.
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"alert"} aria-label={"Close"}></button>
              </div>
              <div className={"alert alert-danger alert-dismissible fade show"} role={"alert"}>
                <span className={"fw-bold"}>Danger alert:</span> Dismiss me by clicking the close button on the right.
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"alert"} aria-label={"Close"}></button>
              </div>
              <div className={"alert alert-warning alert-dismissible fade show"} role={"alert"}>
                <span className={"fw-bold"}>Warning alert:</span> Dismiss me by clicking the close button on the right.
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"alert"} aria-label={"Close"}></button>
              </div>
              <div className={"alert alert-info alert-dismissible fade show"} role={"alert"}>
                <span className={"fw-bold"}>Info alert:</span> Dismiss me by clicking the close button on the right.
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"alert"} aria-label={"Close"}></button>
              </div>
              <div className={"alert alert-light alert-dismissible fade show"} role={"alert"}>
                <span className={"fw-bold"}>Light alert:</span> Dismiss me by clicking the close button on the right.
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"alert"} aria-label={"Close"}></button>
              </div>
              <div className={"alert alert-dark alert-dismissible fade show mb-0"} role={"alert"}>
                <span className={"fw-bold"}>Dark alert:</span> Dismiss me by clicking the close button on the right.
                <button className={"btn-close btn-close-white"} type={"button"} data-bs-dismiss={"alert"} aria-label={"Close"}></button>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary alert -->\n<div class=\"alert alert-primary alert-dismissible fade show\" role=\"alert\">\n  <span class='fw-bold'>Primary alert:</span> Dismiss me by clicking the close button on the right.\n  <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n\n<!-- Secondary alert -->\n<div class=\"alert alert-secondary alert-dismissible fade show\" role=\"alert\">\n  <span class='fw-bold'>Secondary alert:</span> Dismiss me by clicking the close button on the right.\n  <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n\n<!-- Success alert -->\n<div class=\"alert alert-success alert-dismissible fade show\" role=\"alert\">\n  <span class='fw-bold'>Success alert:</span> Dismiss me by clicking the close button on the right.\n  <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n\n<!-- Danger alert -->\n<div class=\"alert alert-danger alert-dismissible fade show\" role=\"alert\">\n  <span class='fw-bold'>Danger alert:</span> Dismiss me by clicking the close button on the right.\n  <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n\n<!-- Warning alert -->\n<div class=\"alert alert-warning alert-dismissible fade show\" role=\"alert\">\n  <span class='fw-bold'>Warning alert:</span> Dismiss me by clicking the close button on the right.\n  <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n\n<!-- Info alert -->\n<div class=\"alert alert-info alert-dismissible fade show\" role=\"alert\">\n  <span class='fw-bold'>Info alert:</span> Dismiss me by clicking the close button on the right.\n  <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n\n<!-- Light alert -->\n<div class=\"alert alert-light alert-dismissible fade show\" role=\"alert\">\n  <span class='fw-bold'>Light alert:</span> Dismiss me by clicking the close button on the right.\n  <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n\n<!-- Dark alert -->\n<div class=\"alert alert-dark alert-dismissible fade show\" role=\"alert\">\n  <span class='fw-bold'>Dark alert:</span> Dismiss me by clicking the close button on the right.\n  <button class=\"btn-close btn-close-white\" type=\"button\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Additional content */}
        <section id={"alerts-additional-content"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Additional content</h2>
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
              <div className={"alert alert-primary mb-0"} role={"alert"}>
                <h4 className={"pt-2 alert-heading"}>Well done!</h4>
                <p>Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.</p>
                <hr className={"opacity-25 my-0"} style={{ "color": "currentColor" }} />
                <p className={"pt-3 mb-2"}>Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary alert with additional content -->\n<div class=\"alert alert-primary mb-0\" role=\"alert\">\n  <h4 class=\"pt-2 alert-heading\">Well done!</h4>\n  <p>Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.</p>\n  <hr class=\"opacity-25 my-0\" style=\"color: currentColor;\">\n  <p class=\"pt-3 mb-2\">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>\n</div>"}</code></pre>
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
          <a href={"#alerts-basic"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Basic example</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#alerts-icon"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Alert with icon</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#alerts-dismissible"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Dismissible alerts</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#alerts-additional-content"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Additional content</a>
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
