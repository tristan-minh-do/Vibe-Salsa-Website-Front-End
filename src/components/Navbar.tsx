import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/navbar.html. Original HTML was not modified. */
export default function Navbar(): JSX.Element {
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
                <a href={"navbar.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Navbar</a>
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
            <h1 className={"pb-1"}>Navbar</h1>
            <p className={"text-muted fs-lg mb-2"}>Responsive navigation header that includes support for branding, navigation, and more.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/navbar/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>


        {/* Info alert */}
        <div className={"alert alert-info mt-5 mb-n1 mb-lg-0"} role={"alert"}>
          <div className={"d-flex"}>
            <i className={"bx bx-info-circle lead mt-1 me-2 me-sm-3"}></i>
            <p className={"mt-1 mb-0"}>Add class <span className={"fw-semibold"}>navbar-sticky</span> to <span className={"fw-semibold"}>navbar</span> to make it stick to the top of the page when scrolling.</p>
          </div>
        </div>
        

        {/* Supported content */}
        <section id={"navbar-content"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Supported content</h2>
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
              <header className={"navbar navbar-expand-lg bg-light shadow-sm border border-light rounded-3 mb-4"}>
                <div className={"container px-3"}>
                  <a href={"#"} className={"navbar-brand"}>
                    <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                    Silicon
                  </a>
                  <button className={"navbar-toggler"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#navbarCollapse1"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
                    <span className={"navbar-toggler-icon"}></span>
                  </button>
                  <nav id={"navbarCollapse1"} className={"collapse navbar-collapse"}>
                    <hr className={"d-lg-none mt-3 mb-2"} />
                    <ul className={"navbar-nav me-auto"}>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link active"}>Home</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>Link</a>
                      </li>
                      <li className={"nav-item dropdown"}>
                        <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"} data-bs-auto-close={"outside"} aria-expanded={"false"}>Dropdown</a>
                        <ul className={"dropdown-menu"}>
                          <li>
                            <a href={"#"} className={"dropdown-item"}>Action link</a>
                          </li>
                          <li className={"dropdown"}>
                            <a href={"#"} className={"dropdown-item dropdown-toggle"} data-bs-toggle={"dropdown"} aria-expanded={"false"}>Dropdown</a>
                            <ul className={"dropdown-menu"}>
                              <li><a className={"dropdown-item"} href={"#"}>Action link</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Another action</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Something else here</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Yet another link</a></li>
                            </ul>
                          </li>
                          <li><a className={"dropdown-item"} href={"#"}> Another action</a></li>
                          <li><a className={"dropdown-item"} href={"#"}>Something else here</a></li>
                        </ul>
                      </li>
                      <li className={"nav-item"}>
                        <a className={"nav-link disabled"} href={"#"}>Disabled</a>
                      </li>
                    </ul>
                    <a href={"#"} className={"btn btn-primary btn-sm fs-sm rounded my-3 my-lg-0"}>
                      <i className={"bx bx-user fs-lg me-2"}></i>
                      Sign up
                    </a>
                  </nav>
                </div>
              </header>
              <header className={"navbar navbar-expand-lg bg-light shadow-sm border border-light rounded-3 mb-4"}>
                <div className={"container px-3"}>
                  <a href={"#"} className={"navbar-brand"}>
                    <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                    Silicon
                  </a>
                  <button className={"navbar-toggler ms-auto"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#navbarCollapse2"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
                    <span className={"navbar-toggler-icon"}></span>
                  </button>
                  <div className={"form-check form-switch mode-switch order-lg-2 ms-4 ms-lg-auto me-lg-4"}>
                    <input type={"checkbox"} className={"form-check-input"} id={"theme-mode1"} />
                    <label className={"form-check-label d-none d-sm-block d-lg-none d-xl-block"} htmlFor={"theme-mode1"}>Light</label>
                    <label className={"form-check-label d-none d-sm-block d-lg-none d-xl-block"} htmlFor={"theme-mode1"}>Dark</label>
                  </div>
                  <a href={"#"} className={"btn btn-secondary btn-sm fs-sm rounded order-lg-3 d-none d-lg-inline-flex"}>
                    <i className={"bx bx-log-in fs-lg me-2"}></i>
                    Sign in
                  </a>
                  <nav id={"navbarCollapse2"} className={"collapse navbar-collapse"}>
                    <hr className={"d-lg-none mt-3 mb-2"} />
                    <ul className={"navbar-nav me-auto"}>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link active"}>Home</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>Services</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>About</a>
                      </li>
                    </ul>
                    <a href={"#"} className={"btn btn-secondary btn-sm fs-sm rounded my-3 d-lg-none"}>
                      <i className={"bx bx-log-in fs-lg me-2"}></i>
                      Sign in
                    </a>
                  </nav>
                </div>
              </header>
              <header className={"d-flex flex-column bg-light shadow-sm border border-light rounded-3 mb-4"}>
                <div id={"searchCollapse"} className={"collapse order-lg-2"}>
                  <div className={"container px-3 py-3 pt-lg-2 pb-lg-4"}>
                    <div className={"position-relative"}>
                      <input type={"search"} className={"form-control form-control-lg ps-5"} placeholder={"Search..."} />
                      <i className={"bx bx-search fs-5 text-muted position-absolute top-50 start-0 translate-middle-y ms-3"}></i>
                    </div>
                  </div>
                </div>
                <div className={"navbar navbar-expand-lg order-lg-1"}>
                  <div className={"container px-3"}>
                    <a href={"#"} className={"navbar-brand"}>
                      <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                      Silicon
                    </a>
                    <div className={"d-flex align-items-center order-lg-2 ms-auto"}>
                      <a href={"#searchCollapse"} className={"nav-link px-2"} data-bs-toggle={"collapse"} aria-label={"Search"}>
                        <i className={"bx bx-search fs-4 mx-1"}></i>
                      </a>
                      <a href={"#"} className={"nav-link d-none d-lg-block px-2"} aria-label={"Account"}>
                        <i className={"bx bx-user fs-4 mx-1"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary rounded-circle position-relative ms-2"} aria-label={"Cart"}>
                        <span className={"badge bg-danger rounded-circle position-absolute top-0 start-100 translate-middle-x ms-n1 mt-n2"}>2</span>
                        <i className={"bx bx-cart fs-4"}></i>
                      </a>
                    </div>
                    <button className={"navbar-toggler ms-3"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#navbarCollapse3"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
                      <span className={"navbar-toggler-icon"}></span>
                    </button>
                    <nav id={"navbarCollapse3"} className={"collapse navbar-collapse"}>
                      <hr className={"d-lg-none mt-3 mb-2"} />
                      <ul className={"navbar-nav me-auto"}>
                        <li className={"nav-item"}>
                          <a href={"#"} className={"nav-link active"}>Home</a>
                        </li>
                        <li className={"nav-item"}>
                          <a href={"#"} className={"nav-link"}>Services</a>
                        </li>
                        <li className={"nav-item"}>
                          <a href={"#"} className={"nav-link"}>About</a>
                        </li>
                        <li className={"nav-item"}>
                          <a href={"#"} className={"nav-link"}>Contacts</a>
                        </li>
                        <li className={"d-lg-none my-2"}><hr /></li>
                        <li className={"nav-item d-lg-none"}>
                          <a href={"#"} className={"nav-link"}>
                            <i className={"bx bx-user fs-5 me-2"}></i>
                            My account
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </header>
              <header className={"navbar navbar-expand-lg bg-light shadow-sm border border-light rounded-3 mb-4"}>
                <div className={"container px-3"}>
                  <a href={"#"} className={"navbar-brand"}>
                    <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                    Silicon
                  </a>
                  <button className={"navbar-toggler ms-auto"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#navbarCollapse4"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
                    <span className={"navbar-toggler-icon"}></span>
                  </button>
                  <div className={"d-flex d-lg-none order-lg-3"}>
                    <a href={"tel:4055550128"} className={"nav-link px-2 ms-2"} aria-label={"Phone"}>
                      <i className={"bx bx-mobile-alt fs-2"}></i>
                    </a>
                    <a href={"mailto:hello@example.com"} className={"nav-link px-2"} aria-label={"Chat"}>
                      <i className={"bx bx-chat fs-2"}></i>
                    </a>
                  </div>
                  <div className={"d-none d-lg-flex order-lg-3"}>
                    <a href={"tel:4055550128"} className={"d-flex align-items-center text-decoration-none ms-4"}>
                      <i className={"bx bx-mobile-alt fs-2 text-primary"}></i>
                      <div className={"fs-sm text-nowrap ps-2"}>
                        <h6 className={"fs-sm mb-0"}>Call us</h6>
                        <span className={"text-nav"}>(405) 555‑0128</span>
                      </div>
                    </a>
                    <a href={"mailto:hello@example.com"} className={"d-flex align-items-center text-decoration-none ms-4"}>
                      <i className={"bx bx-chat fs-2 text-primary"}></i>
                      <div className={"fs-sm ps-2"}>
                        <h6 className={"fs-sm mb-0"}>Talk to us</h6>
                        <span className={"text-nav"}>hello@example.com</span>
                      </div>
                    </a>
                  </div>
                  <nav id={"navbarCollapse4"} className={"collapse navbar-collapse order-lg-2"}>
                    <hr className={"d-lg-none mt-3 mb-2"} />
                    <ul className={"navbar-nav me-auto"}>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link active"}>Home</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>Services</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>About</a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </header>
              <header className={"navbar navbar-expand-lg bg-light shadow-sm border border-light rounded-3"}>
                <div className={"container px-3"}>
                  <a href={"#"} className={"navbar-brand"}>
                    <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                    Silicon
                  </a>
                  <button className={"navbar-toggler ms-auto"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#navbarCollapse5"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
                    <span className={"navbar-toggler-icon"}></span>
                  </button>
                  <div className={"nav dropdown d-block order-lg-3 ms-4"}>
                    <a href={"#"} className={"d-flex nav-link p-0"} data-bs-toggle={"dropdown"}>
                      <img src={"/assets/img/avatar/09.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                      <div className={"d-none d-sm-block ps-2"}>
                        <div className={"fs-xs lh-1 opacity-60"}>Hello,</div>
                        <div className={"fs-sm dropdown-toggle"}>Alexander</div>
                      </div>
                    </a>
                    <ul className={"dropdown-menu dropdown-menu-end my-1"} style={{ "width": "14rem" }}>
                      <li>
                        <a href={"#"} className={"dropdown-item d-flex align-items-center"}>
                          <i className={"bx bx-shopping-bag fs-base opacity-60 me-2"}></i>
                          Orders
                          <span className={"bg-success rounded-circle mt-n2 ms-1"} style={{ "width": "5px", "height": "5px" }}></span>
                          <span className={"ms-auto fs-xs text-muted"}>2</span>
                        </a>
                      </li>
                      <li>
                        <a href={"#"} className={"dropdown-item d-flex align-items-center"}>
                          <i className={"bx bx-dollar fs-base opacity-60 me-2"}></i>
                          Sales
                          <span className={"ms-auto fs-xs text-muted"}>$735.00</span>
                        </a>
                      </li>
                      <li>
                        <a href={"#"} className={"dropdown-item d-flex align-items-center"}>
                          <i className={"bx bx-chat fs-base opacity-60 me-2"}></i>
                          Messages
                          <span className={"bg-success rounded-circle mt-n2 ms-1"} style={{ "width": "5px", "height": "5px" }}></span>
                          <span className={"ms-auto fs-xs text-muted"}>1</span>
                        </a>
                      </li>
                      <li>
                        <a href={"#"} className={"dropdown-item d-flex align-items-center"}>
                          <i className={"bx bx-group fs-base opacity-60 me-2"}></i>
                          Followers
                          <span className={"ms-auto fs-xs text-muted"}>146</span>
                        </a>
                      </li>
                      <li>
                        <a href={"#"} className={"dropdown-item d-flex align-items-center"}>
                          <i className={"bx bx-star fs-base opacity-60 me-2"}></i>
                          Reviews
                          <span className={"ms-auto fs-xs text-muted"}>15</span>
                        </a>
                      </li>
                      <li>
                        <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                          <i className={"bx bx-heart fs-base opacity-60 me-2"}></i>
                          Favorites
                          <span className={"ms-auto fs-xs text-muted"}>6</span>
                        </a>
                      </li>
                      <li className={"dropdown-divider"}></li>
                      <li>
                        <a className={"dropdown-item d-flex align-items-center"} href={"#"}>
                          <i className={"bx bx-log-out fs-base opacity-60 me-2"}></i>
                          Sign out
                        </a>
                      </li>
                    </ul>
                  </div>
                  <nav id={"navbarCollapse5"} className={"collapse navbar-collapse order-lg-2"}>
                    <hr className={"d-lg-none mt-3 mb-2"} />
                    <ul className={"navbar-nav me-auto"}>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link active"}>Home</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>Services</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>About</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>Contacts</a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </header>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Menu with dropdown + Button -->\n<header class=\"navbar navbar-expand-lg bg-light shadow-sm\">\n  <div class=\"container\">\n    <a href=\"#\" class=\"navbar-brand\">\n      <img src=\"assets/img/logo.svg\" width=\"47\" alt=\"Silicon\">\n      Silicon\n    </a>\n    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbarCollapse1\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n      <span class=\"navbar-toggler-icon\"></span>\n    </button>\n    <nav id=\"navbarCollapse1\" class=\"collapse navbar-collapse\">\n      <hr class=\"d-lg-none mt-3 mb-2\">\n      <ul class=\"navbar-nav me-auto\">\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link active\">Home</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">Link</a>\n        </li>\n        <li class=\"nav-item dropdown\">\n          <a href=\"#\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" data-bs-auto-close=\"outside\" aria-expanded=\"false\">Dropdown</a>\n          <ul class=\"dropdown-menu\">\n            <li>\n              <a href=\"#\" class=\"dropdown-item\">Action link</a>\n            </li>\n            <li class=\"dropdown\">\n              <a href=\"#\" class=\"dropdown-item dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">Dropdown</a>\n              <ul class=\"dropdown-menu\">\n                <li><a class=\"dropdown-item\" href=\"#\">Action link</a></li>\n                <li><a class=\"dropdown-item\" href=\"#\">Another action</a></li>\n                <li><a class=\"dropdown-item\" href=\"#\">Something else here</a></li>\n                <li><a class=\"dropdown-item\" href=\"#\">Yet another link</a></li>\n              </ul>\n            </li>\n            <li><a class=\"dropdown-item\" href=\"#\"> Another action</a></li>\n            <li><a class=\"dropdown-item\" href=\"#\">Something else here</a></li>\n          </ul>\n        </li>\n        <li class=\"nav-item\">\n          <a class=\"nav-link disabled\" href=\"#\">Disabled</a>\n        </li>\n      </ul>\n      <a href=\"#\" class=\"btn btn-primary btn-sm fs-sm rounded my-3 my-lg-0\">\n        <i class=\"bx bx-user fs-lg me-2\"></i>\n        Sign up\n      </a>\n    </nav>\n  </div>\n</header>\n\n<!-- Menu + Theme mode switch + Button -->\n<header class=\"navbar navbar-expand-lg bg-light shadow-sm\">\n  <div class=\"container\">\n    <a href=\"#\" class=\"navbar-brand\">\n      <img src=\"assets/img/logo.svg\" width=\"47\" alt=\"Silicon\">\n      Silicon\n    </a>\n    <button class=\"navbar-toggler ms-auto\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbarCollapse2\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n      <span class=\"navbar-toggler-icon\"></span>\n    </button>\n    <div class=\"form-check form-switch mode-switch order-lg-2 ms-4 ms-lg-auto me-lg-4\" data-bs-toggle=\"mode\">\n      <input type=\"checkbox\" class=\"form-check-input\" id=\"theme-mode\">\n      <label class=\"form-check-label d-none d-sm-block d-lg-none d-xl-block\" for=\"theme-mode\">Light</label>\n      <label class=\"form-check-label d-none d-sm-block d-lg-none d-xl-block\" for=\"theme-mode\">Dark</label>\n    </div>\n    <a href=\"#\" class=\"btn btn-secondary btn-sm fs-sm rounded order-lg-3 d-none d-lg-inline-flex\">\n      <i class=\"bx bx-log-in fs-lg me-2\"></i>\n      Sign in\n    </a>\n    <nav id=\"navbarCollapse2\" class=\"collapse navbar-collapse\">\n      <hr class=\"d-lg-none mt-3 mb-2\">\n      <ul class=\"navbar-nav me-auto\">\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link active\">Home</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">Services</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">About</a>\n        </li>\n      </ul>\n      <a href=\"#\" class=\"btn btn-secondary btn-sm fs-sm rounded my-3 d-lg-none\">\n        <i class=\"bx bx-log-in fs-lg me-2\"></i>\n        Sign in\n      </a>\n    </nav>\n  </div>\n</header>\n\n<!-- Menu + Search + Account + Shopping cart -->\n<header class=\"d-flex flex-column bg-light shadow-sm\">\n  <div id=\"searchCollapse\" class=\"collapse order-lg-2\">\n    <div class=\"container py-3 pt-lg-2 pb-lg-4\">\n      <div class=\"position-relative\">\n      <input type=\"search\" class=\"form-control form-control-lg ps-5\" placeholder=\"Search...\">\n      <i class=\"bx bx-search fs-5 text-muted position-absolute top-50 start-0 translate-middle-y ms-3\"></i>\n      </div>\n    </div>\n  </div>\n  <div class=\"navbar navbar-expand-lg order-lg-1\">\n    <div class=\"container\">\n      <a href=\"#\" class=\"navbar-brand\">\n        <img src=\"assets/img/logo.svg\" width=\"47\" alt=\"Silicon\">\n        Silicon\n      </a>\n      <div class=\"d-flex align-items-center order-lg-2 ms-auto\">\n        <a href=\"#searchCollapse\" class=\"nav-link px-2\" data-bs-toggle=\"collapse\" aria-label=\"Search\">\n          <i class=\"bx bx-search fs-4 mx-1\"></i>\n        </a>\n        <a href=\"#\" class=\"nav-link d-none d-lg-block px-2\" aria-label=\"Account\">\n          <i class=\"bx bx-user fs-4 mx-1\"></i>\n        </a>\n        <a href=\"#\" class=\"btn btn-icon btn-secondary rounded-circle position-relative ms-2\" aria-label=\"Cart\">\n          <span class=\"badge bg-danger rounded-circle position-absolute top-0 start-100 translate-middle-x ms-n1 mt-n2\">2</span>\n          <i class=\"bx bx-cart fs-4\"></i>\n        </a>\n      </div>\n      <button class=\"navbar-toggler ms-3\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbarCollapse3\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n        <span class=\"navbar-toggler-icon\"></span>\n      </button>\n      <nav id=\"navbarCollapse3\" class=\"collapse navbar-collapse\">\n        <hr class=\"d-lg-none mt-3 mb-2\">\n        <ul class=\"navbar-nav me-auto\">\n          <li class=\"nav-item\">\n            <a href=\"#\" class=\"nav-link active\">Home</a>\n          </li>\n          <li class=\"nav-item\">\n            <a href=\"#\" class=\"nav-link\">Services</a>\n          </li>\n          <li class=\"nav-item\">\n            <a href=\"#\" class=\"nav-link\">About</a>\n          </li>\n          <li class=\"nav-item\">\n            <a href=\"#\" class=\"nav-link\">Contacts</a>\n          </li>\n          <li class=\"d-lg-none my-2\"><hr></li>\n          <li class=\"nav-item d-lg-none\">\n            <a href=\"#\" class=\"nav-link\">\n              <i class=\"bx bx-user fs-5 me-2\"></i>\n              My account\n            </a>\n          </li>\n        </ul>\n      </nav>\n    </div>\n  </div>\n</header>\n\n<!-- Menu + Contact (Phone / Email) links -->\n<header class=\"navbar navbar-expand-lg bg-light shadow-sm\">\n  <div class=\"container\">\n    <a href=\"#\" class=\"navbar-brand\">\n      <img src=\"assets/img/logo.svg\" width=\"47\" alt=\"Silicon\">\n      Silicon\n    </a>\n    <button class=\"navbar-toggler ms-auto\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbarCollapse4\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n      <span class=\"navbar-toggler-icon\"></span>\n    </button>\n    <div class=\"d-flex d-lg-none order-lg-3\">\n      <a href=\"tel:4055550128\" class=\"nav-link px-2 ms-2\" aria-label=\"Phone\">\n        <i class=\"bx bx-mobile-alt fs-2\"></i>\n      </a>\n      <a href=\"mailto:hello@example.com\" class=\"nav-link px-2\" aria-label=\"Chat\">\n        <i class=\"bx bx-chat fs-2\"></i>\n      </a>\n    </div>\n    <div class=\"d-none d-lg-flex order-lg-3\">\n      <a href=\"tel:4055550128\" class=\"d-flex align-items-center text-decoration-none ms-4\">\n        <i class=\"bx bx-mobile-alt fs-2 text-primary\"></i>\n        <div class=\"fs-sm text-nowrap ps-2\">\n          <h6 class=\"fs-sm mb-0\">Call&nbsp;us</h6>\n          <span class=\"text-nav\">(405)&nbsp;555&#8209;0128</span>\n        </div>\n      </a>\n      <a href=\"mailto:hello@example.com\" class=\"d-flex align-items-center text-decoration-none ms-4\">\n        <i class=\"bx bx-chat fs-2 text-primary\"></i>\n        <div class=\"fs-sm ps-2\">\n          <h6 class=\"fs-sm mb-0\">Talk to us</h6>\n          <span class=\"text-nav\">hello@example.com</span>\n        </div>\n      </a>\n    </div>\n    <nav id=\"navbarCollapse4\" class=\"collapse navbar-collapse order-lg-2\">\n      <hr class=\"d-lg-none mt-3 mb-2\">\n      <ul class=\"navbar-nav me-auto\">\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link active\">Home</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">Services</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">About</a>\n        </li>\n      </ul>\n    </nav>\n  </div>\n</header>\n\n<!-- User logged in state. User account dropdown -->\n<header class=\"navbar navbar-expand-lg bg-light shadow-sm\">\n  <div class=\"container\">\n    <a href=\"#\" class=\"navbar-brand\">\n      <img src=\"assets/img/logo.svg\" width=\"47\" alt=\"Silicon\">\n      Silicon\n    </a>\n    <button class=\"navbar-toggler ms-auto\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbarCollapse5\" aria-expanded=\"false\">\n      <span class=\"navbar-toggler-icon\"></span>\n    </button>\n    <div class=\"nav dropdown d-block order-lg-3 ms-4\">\n      <a href=\"#\" class=\"d-flex nav-link p-0\" data-bs-toggle=\"dropdown\">\n        <img src=\"assets/img/avatar/09.jpg\" class=\"rounded-circle\" width=\"48\" alt=\"Avatar\">\n        <div class=\"d-none d-sm-block ps-2\">\n          <div class=\"fs-xs lh-1 opacity-60\">Hello,</div>\n          <div class=\"fs-sm dropdown-toggle\">Alexander</div>\n        </div>\n      </a>\n      <ul class=\"dropdown-menu dropdown-menu-end my-1\" style=\"width: 14rem;\">\n        <li>\n          <a href=\"#\" class=\"dropdown-item d-flex align-items-center\">\n            <i class=\"bx bx-shopping-bag fs-base opacity-60 me-2\"></i>\n            Orders\n            <span class=\"bg-success rounded-circle mt-n2 ms-1\" style=\"width: 5px; height: 5px;\"></span>\n            <span class=\"ms-auto fs-xs text-muted\">2</span>\n          </a>\n        </li>\n        <li>\n          <a href=\"#\" class=\"dropdown-item d-flex align-items-center\">\n            <i class=\"bx bx-dollar fs-base opacity-60 me-2\"></i>\n            Sales\n            <span class=\"ms-auto fs-xs text-muted\">$735.00</span>\n          </a>\n        </li>\n        <li>\n          <a href=\"#\" class=\"dropdown-item d-flex align-items-center\">\n            <i class=\"bx bx-chat fs-base opacity-60 me-2\"></i>\n            Messages\n            <span class=\"bg-success rounded-circle mt-n2 ms-1\" style=\"width: 5px; height: 5px;\"></span>\n            <span class=\"ms-auto fs-xs text-muted\">1</span>\n          </a>\n        </li>\n        <li>\n          <a href=\"#\" class=\"dropdown-item d-flex align-items-center\">\n            <i class=\"bx bx-group fs-base opacity-60 me-2\"></i>\n            Followers\n            <span class=\"ms-auto fs-xs text-muted\">146</span>\n          </a>\n        </li>\n        <li>\n          <a href=\"#\" class=\"dropdown-item d-flex align-items-center\">\n            <i class=\"bx bx-star fs-base opacity-60 me-2\"></i>\n            Reviews\n            <span class=\"ms-auto fs-xs text-muted\">15</span>\n          </a>\n        </li>\n        <li>\n          <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n            <i class=\"bx bx-heart fs-base opacity-60 me-2\"></i>\n            Favorites\n            <span class=\"ms-auto fs-xs text-muted\">6</span>\n          </a>\n        </li>\n        <li class=\"dropdown-divider\"></li>\n        <li>\n          <a class=\"dropdown-item d-flex align-items-center\" href=\"#\">\n            <i class=\"bx bx-log-out fs-base opacity-60 me-2\"></i>\n            Sign out\n          </a>\n        </li>\n      </ul>\n    </div>\n    <nav id=\"navbarCollapse5\" class=\"collapse navbar-collapse order-lg-2\">\n      <hr class=\"d-lg-none mt-3 mb-2\">\n      <ul class=\"navbar-nav me-auto\">\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link active\">Home</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">Services</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">About</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">Contacts</a>\n        </li>\n      </ul>\n    </nav>\n  </div>\n</header>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Color schemes */}
        <section id={"navbar-colors"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Color schemes</h2>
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
              <header className={"navbar navbar-expand-lg navbar-dark bg-dark border border-light rounded-3 mb-4"}>
                <div className={"container px-3"}>
                  <a href={"#"} className={"navbar-brand"}>
                    <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                    Silicon
                  </a>
                  <button className={"navbar-toggler"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#navbarDarkCollapse"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
                    <span className={"navbar-toggler-icon"}></span>
                  </button>
                  <nav id={"navbarDarkCollapse"} className={"collapse navbar-collapse"}>
                    <hr className={"d-lg-none text-light opacity-15 mt-3 mb-2"} />
                    <ul className={"navbar-nav me-auto"}>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link active"}>Home</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>Link</a>
                      </li>
                      <li className={"nav-item dropdown"}>
                        <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"} data-bs-auto-close={"outside"} aria-expanded={"false"}>Dropdown</a>
                        <ul className={"dropdown-menu dropdown-menu-dark"}>
                          <li>
                            <a href={"#"} className={"dropdown-item"}>Action link</a>
                          </li>
                          <li className={"dropdown"}>
                            <a href={"#"} className={"dropdown-item dropdown-toggle"} data-bs-toggle={"dropdown"} aria-expanded={"false"}>Dropdown</a>
                            <ul className={"dropdown-menu dropdown-menu-dark"}>
                              <li><a className={"dropdown-item"} href={"#"}>Action link</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Another action</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Something else here</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Yet another link</a></li>
                            </ul>
                          </li>
                          <li><a className={"dropdown-item"} href={"#"}> Another action</a></li>
                          <li><a className={"dropdown-item"} href={"#"}>Something else here</a></li>
                        </ul>
                      </li>
                      <li className={"nav-item"}>
                        <a className={"nav-link disabled"} href={"#"}>Disabled</a>
                      </li>
                    </ul>
                    <a href={"#"} className={"btn btn-primary btn-sm fs-sm rounded my-3 my-lg-0"}>
                      <i className={"bx bx-user fs-lg me-2"}></i>
                      Sign up
                    </a>
                  </nav>
                </div>
              </header>
              <header className={"navbar navbar-expand-lg bg-secondary rounded-3"}>
                <div className={"container px-3"}>
                  <a href={"#"} className={"navbar-brand"}>
                    <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                    Silicon
                  </a>
                  <button className={"navbar-toggler"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#navbarSecondaryCollapse"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
                    <span className={"navbar-toggler-icon"}></span>
                  </button>
                  <nav id={"navbarSecondaryCollapse"} className={"collapse navbar-collapse"}>
                    <hr className={"d-lg-none mt-3 mb-2"} />
                    <ul className={"navbar-nav me-auto"}>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link active"}>Home</a>
                      </li>
                      <li className={"nav-item"}>
                        <a href={"#"} className={"nav-link"}>Link</a>
                      </li>
                      <li className={"nav-item dropdown"}>
                        <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"} data-bs-auto-close={"outside"} aria-expanded={"false"}>Dropdown</a>
                        <ul className={"dropdown-menu"}>
                          <li>
                            <a href={"#"} className={"dropdown-item"}>Action link</a>
                          </li>
                          <li className={"dropdown"}>
                            <a href={"#"} className={"dropdown-item dropdown-toggle"} data-bs-toggle={"dropdown"} aria-expanded={"false"}>Dropdown</a>
                            <ul className={"dropdown-menu"}>
                              <li><a className={"dropdown-item"} href={"#"}>Action link</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Another action</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Something else here</a></li>
                              <li><a className={"dropdown-item"} href={"#"}>Yet another link</a></li>
                            </ul>
                          </li>
                          <li><a className={"dropdown-item"} href={"#"}> Another action</a></li>
                          <li><a className={"dropdown-item"} href={"#"}>Something else here</a></li>
                        </ul>
                      </li>
                      <li className={"nav-item"}>
                        <a className={"nav-link disabled"} href={"#"}>Disabled</a>
                      </li>
                    </ul>
                    <a href={"#"} className={"btn btn-primary btn-sm fs-sm rounded my-3 my-lg-0"}>
                      <i className={"bx bx-user fs-lg me-2"}></i>
                      Sign up
                    </a>
                  </nav>
                </div>
              </header>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Dark navbar -->\n<header class=\"navbar navbar-expand-lg navbar-dark bg-dark\">\n  <div class=\"container\">\n    ...\n  </div>\n</header>\n\n<!-- Gray navbar -->\n<header class=\"navbar navbar-expand-lg bg-secondary\">\n  <div class=\"container\">\n    ...\n  </div>\n</header>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Responsive offcanvas menu */}
        <section id={"navbar-offcanvas"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Responsive offcanvas menu</h2>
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
              <iframe className={"w-100 shadow mt-2"} src={"navbar-offcanvas.html"} height={500} style={{ "maxWidth": "375px" }} title={"Navbar offcanvas navigation example"}></iframe>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Navbar with offcanvas menu on mobile -->\n<header class=\"navbar navbar-expand-lg bg-light shadow-sm\">\n  <div class=\"container\">\n    <a href=\"#\" class=\"navbar-brand flex-shrink-0\">\n      <img src=\"assets/img/logo.svg\" width=\"47\" alt=\"Silicon\">\n      Silicon\n    </a>\n    <button type=\"button\" class=\"navbar-toggler ms-auto\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#navbarNav\" aria-controls=\"navbarNav\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n      <span class=\"navbar-toggler-icon\"></span>\n    </button>\n    <div class=\"offcanvas offcanvas-end\" id=\"navbarNav\">\n      <div class=\"offcanvas-header shadow-sm\">\n        <h6 class=\"offcanvas-title\">Menu</h6>\n        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"offcanvas\"></button>\n      </div>\n      <ul class=\"navbar-nav offcanvas-body pt-3\">\n        <li class=\"nav-item active\">\n          <a href=\"#\" class=\"nav-link\">Home</a>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link\">Link</a>\n        </li>\n        <li class=\"nav-item dropdown\">\n          <a href=\"#\" class=\"nav-link dropdown-toggle\" role=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">Dropdown</a>\n          <ul class=\"dropdown-menu\">\n            <li>\n              <a href=\"#\" class=\"dropdown-item\">Action link</a>\n            </li>\n            <li class=\"dropdown\">\n              <a href=\"#\" class=\"dropdown-item dropdown-toggle\" role=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">Dropdown</a>\n              <ul class=\"dropdown-menu\">\n                <li>\n                  <a href=\"#\" class=\"dropdown-item\">Action link</a>\n                </li>\n                <li>\n                  <a href=\"#\" class=\"dropdown-item\">Another action</a>\n                </li>\n                <li>\n                  <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n                </li>\n                <li>\n                  <a href=\"#\" class=\"dropdown-item\">Yet another link</a>\n                </li>\n              </ul>\n            </li>\n            <li>\n              <a href=\"#\" class=\"dropdown-item\">Another action</a>\n            </li>\n            <li>\n              <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n            </li>\n          </ul>\n        </li>\n        <li class=\"nav-item\">\n          <a href=\"#\" class=\"nav-link disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n        </li>\n      </ul>\n    </div>\n  </div>\n</header>"}</code></pre>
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
          <a href={"#navbar-content"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Supported content</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#navbar-colors"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Color schemes</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#navbar-offcanvas"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Responsive offcanvas menu</a>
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
