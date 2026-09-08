import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/offcanvas.html. Original HTML was not modified. */
export default function Offcanvas(): JSX.Element {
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
                <a href={"offcanvas.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Offcanvas</a>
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
            <h1 className={"pb-1"}>Offcanvas</h1>
            <p className={"text-muted fs-lg mb-2"}>Build hidden sidebars into your project for navigation, shopping carts, widgets etc.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/offcanvas/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>


        {/* Left offcanvas example */}
        <div className={"offcanvas offcanvas-start"} id={"offcanvasLeft"} tabIndex={-1}>
          <div className={"offcanvas-header border-bottom"}>
            <h5 className={"offcanvas-title"}>Left offcanvas</h5>
            <button className={"btn-close"} type={"button"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
          </div>
          <div className={"offcanvas-body"} data-simplebar={""}>
            <p>Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.</p>
          </div>
        </div>

        {/* Right offcanvas example */}
        <div className={"offcanvas offcanvas-end"} id={"offcanvasRight"} tabIndex={-1}>
          <div className={"offcanvas-header border-bottom"}>
            <h5 className={"offcanvas-title"}>Right offcanvas</h5>
            <button className={"btn-close"} type={"button"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
          </div>
          <div className={"offcanvas-body"} data-simplebar={""}>
            <p>Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.</p>
          </div>
        </div>

        {/* Top offcanvas example */}
        <div className={"offcanvas offcanvas-top"} id={"offcanvasTop"} tabIndex={-1}>
          <div className={"offcanvas-header border-bottom"}>
            <h5 className={"offcanvas-title"}>Top offcanvas</h5>
            <button className={"btn-close"} type={"button"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
          </div>
          <div className={"offcanvas-body"} data-simplebar={""}>
            <p>Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.</p>
          </div>
        </div>

        {/* Bottom offcanvas example */}
        <div className={"offcanvas offcanvas-bottom"} id={"offcanvasBottom"} tabIndex={-1}>
          <div className={"offcanvas-header border-bottom"}>
            <h5 className={"offcanvas-title"}>Bottom offcanvas</h5>
            <button className={"btn-close"} type={"button"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
          </div>
          <div className={"offcanvas-body"} data-simplebar={""}>
            <p>Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.</p>
          </div>
        </div>
        

        {/* Offcanvas components */}
        <section id={"offcanvas-components"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Offcanvas components</h2>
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
              <div className={"offcanvas offcanvas-start border border-light shadow-sm mt-2"} data-offcanvas-show={"true"} id={"offcanvas"} tabIndex={-1} style={{ "position": "static", "transform": "none", "visibility": "visible" }}>
                <div className={"offcanvas-header border-bottom"}>
                  <h3 className={"offcanvas-title fs-lg"}>Menu</h3>
                  <button className={"btn-close"} type={"button"} aria-label={"Close"}></button>
                </div>
                <div className={"offcanvas-body py-3 px-2"}>
                  <ul className={"nav flex-column"}>
                    <li className={"nav-item"}><a className={"nav-link active"} href={"#"}>Home</a></li>
                    <li className={"nav-item"}><a className={"nav-link"} href={"#"}>Services</a></li>
                    <li className={"nav-item"}><a className={"nav-link"} href={"#"}>Our Works</a></li>
                    <li className={"nav-item"}><a className={"nav-link"} href={"#"}>About</a></li>
                    <li className={"nav-item"}><a className={"nav-link"} href={"#"}>Our Team</a></li>
                    <li className={"nav-item"}><a className={"nav-link"} href={"#"}>Contacts</a></li>
                  </ul>
                </div>
                <div className={"offcanvas-header d-flex border-top"}>
                  <button className={"btn btn-outline-primary btn-sm w-100 me-2"} type={"button"}>
                    <i className={"bx bx-log-in fs-base me-2"}></i>
                    Sign In
                  </button>
                  <button className={"btn btn-primary btn-sm w-100"} type={"button"}>
                    <i className={"bx bx-user fs-base me-2"}></i>
                    Sign Up
                  </button>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Offcanvas -->\n<div class=\"offcanvas offcanvas-start\" id=\"offcanvas\" tabindex=\"-1\">\n\n  <!-- Header -->\n  <div class=\"offcanvas-header border-bottom\">\n    <h3 class=\"offcanvas-title fs-lg\">Menu</h3>\n    <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\"></button>\n  </div>\n\n  <!-- Body -->\n  <div class=\"offcanvas-body py-3 px-2\">\n    <ul class=\"nav flex-column\">\n    <li class=\"nav-item\">\n      <a class=\"nav-link active\" href=\"#\">Home</a>\n    </li>\n    <li class=\"nav-item\">\n      <a class=\"nav-link\" href=\"#\">Services</a>\n    </li>\n    <li class=\"nav-item\">\n      <a class=\"nav-link\" href=\"#\">Our Works</a>\n    </li>\n    <li class=\"nav-item\">\n      <a class=\"nav-link\" href=\"#\">About</a>\n    </li>\n    <li class=\"nav-item\">\n      <a class=\"nav-link\" href=\"#\">Our Team</a>\n    </li>\n    <li class=\"nav-item\">\n      <a class=\"nav-link\" href=\"#\">Contacts</a>\n    </li>\n  </ul>\n</div>\n\n  <!-- Footer -->\n  <div class=\"offcanvas-header d-flex border-top\">\n    <button class=\"btn btn-outline-primary btn-sm w-100 me-2\" type=\"button\">\n      <i class=\"bx bx-log-in fs-base me-2\"></i>\n      Sign In\n    </button>\n    <button class=\"btn btn-primary btn-sm w-100\" type=\"button\">\n      <i class=\"bx bx-user fs-base me-2\"></i>\n      Sign Up\n    </button>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Placement */}
        <section id={"offcanvas-placement"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Placement</h2>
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
              <button className={"btn btn-outline-secondary me-2 my-1"} type={"button"} data-bs-toggle={"offcanvas"} data-bs-target={"#offcanvasLeft"}>Toggle left offcanvas</button>
              <button className={"btn btn-outline-secondary me-2 my-1"} type={"button"} data-bs-toggle={"offcanvas"} data-bs-target={"#offcanvasRight"}>Toggle right offcanvas</button>
              <button className={"btn btn-outline-secondary me-2 my-1"} type={"button"} data-bs-toggle={"offcanvas"} data-bs-target={"#offcanvasTop"}>Toggle top offcanvas</button>
              <button className={"btn btn-outline-secondary my-1"} type={"button"} data-bs-toggle={"offcanvas"} data-bs-target={"#offcanvasBottom"}>Toggle bottom offcanvas</button>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Offcanvas position: Left -->\n\n<!-- Toogle button -->\n<button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#offcanvasLeft\">Toggle left offcanvas</button>\n\n<!-- Offcanvas -->\n<div class=\"offcanvas offcanvas-start\" id=\"offcanvasLeft\" tabindex=\"-1\">\n  <div class=\"offcanvas-header border-bottom\">\n    <h5 class=\"offcanvas-title\">Left offcanvas</h5>\n    <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"offcanvas-body\">\n    <p>Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.</p>\n  </div>\n</div>\n\n\n<!-- Offcanvas position: Right -->\n\n<!-- Toogle button -->\n<button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#offcanvasRight\">Toggle right offcanvas</button>\n\n<!-- Offcanvas -->\n<div class=\"offcanvas offcanvas-end\" id=\"offcanvasRight\" tabindex=\"-1\">\n  <div class=\"offcanvas-header border-bottom\">\n    <h5 class=\"offcanvas-title\">Right offcanvas</h5>\n    <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"offcanvas-body\">\n    <p>Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.</p>\n  </div>\n</div>\n\n\n<!-- Offcanvas position: Top -->\n\n<!-- Toogle button -->\n<button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#offcanvasTop\">Toggle top offcanvas</button>\n\n<!-- Offcanvas -->\n<div class=\"offcanvas offcanvas-top\" id=\"offcanvasTop\" tabindex=\"-1\">\n  <div class=\"offcanvas-header border-bottom\">\n    <h5 class=\"offcanvas-title\">Top offcanvas</h5>\n    <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"offcanvas-body\">\n    <p>Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.</p>\n  </div>\n</div>\n\n\n<!-- Offcanvas position: Bottom -->\n\n<!-- Toogle button -->\n<button class=\"btn btn-outline-secondary\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#offcanvasBottom\">Toggle bottom offcanvas</button>\n\n<!-- Offcanvas -->\n<div class=\"offcanvas offcanvas-bottom\" id=\"offcanvasBottom\" tabindex=\"-1\">\n  <div class=\"offcanvas-header border-bottom\">\n    <h5 class=\"offcanvas-title\">Bottom offcanvas</h5>\n    <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\"></button>\n  </div>\n  <div class=\"offcanvas-body\">\n    <p>Content for the offcanvas goes here. You can place just about any Bootstrap component or custom elements here.</p>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Mobile menu offcanvas (responsive) */}
        <section id={"offcanvas-mobile"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Mobile menu offcanvas (responsive)</h2>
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
              <iframe className={"w-100 shadow mt-2"} src={"navbar-offcanvas.html"} height={500} style={{ "maxWidth": "375px" }} title={"Navbar with offcanvas example"}></iframe>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Navbar with offcanvas menu on mobile -->\n<header class=\"navbar navbar-expand-lg bg-light shadow-sm\">\n  <div class=\"container\">\n    <a href=\"#\" class=\"navbar-brand flex-shrink-0\">\n      <img src=\"assets/img/logo.svg\" width=\"47\" alt=\"Silicon\">\n      Silicon\n    </a>\n    <button type=\"button\" class=\"navbar-toggler ms-auto\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#navbarNav\" aria-controls=\"navbarNav\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n      <span class=\"navbar-toggler-icon\"></span>\n    </button>\n    <div class=\"offcanvas offcanvas-end\" id=\"navbarNav\">\n      <div class=\"offcanvas-header shadow-sm\">\n        <h6 class=\"offcanvas-title\">Menu</h6>\n        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\"></button>\n      </div>\n      <ul class=\"navbar-nav offcanvas-body pt-3\">\n        <li class=\"nav-item active\">\n          <a href=\"#\" class=\"nav-link\">Home</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">Link</a>\n        </li>\n        <li class=\"nav-item dropdown\">\n          <a href=\"#\" class=\"nav-link dropdown-toggle\" role=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">Dropdown</a>\n          <ul class=\"dropdown-menu\">\n            <li>\n              <a href=\"#\" class=\"dropdown-item\">Action link</a>\n            </li>\n            <li class=\"dropdown\">\n              <a href=\"#\" class=\"dropdown-item dropdown-toggle\" role=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">Dropdown</a>\n              <ul class=\"dropdown-menu\">\n                <li>\n                  <a href=\"#\" class=\"dropdown-item\">Action link</a>\n                </li>\n                <li>\n                  <a href=\"#\" class=\"dropdown-item\">Another action</a>\n                </li>\n                <li>\n                  <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n                </li>\n                <li>\n                  <a href=\"#\" class=\"dropdown-item\">Yet another link</a>\n                </li>\n              </ul>\n            </li>\n            <li>\n              <a href=\"#\" class=\"dropdown-item\">Another action</a>\n            </li>\n            <li>\n              <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n            </li>\n          </ul>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n        </li>\n      </ul>\n    </div>\n  </div>\n</header>"}</code></pre>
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
          <a href={"#offcanvas-components"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Offcanvas components</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#offcanvas-placement"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Placement</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#offcanvas-mobile"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Mobile menu offcanvas (responsive)</a>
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
