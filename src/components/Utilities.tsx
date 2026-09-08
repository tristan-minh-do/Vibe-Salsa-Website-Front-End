import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/utilities.html. Original HTML was not modified. */
export default function Utilities(): JSX.Element {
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
                <a href={"toasts.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Toasts</a>
                <a href={"tooltips.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tooltips</a>
                <a href={"video-popup.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Video popup</a>
              </div>
              <h3 className={"fs-lg"}>Utilities</h3>
              <div className={"list-group list-group-flush mx-n4 pb-2"}>
                <a href={"https://getbootstrap.com/docs/5.3/utilities/background/"} className={"list-group-item list-group-item-action border-0 py-2 px-4"} target={"_blank"} rel={"noopener"}>Bootstrap</a>
                <a href={"utilities.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Silicon</a>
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
            <h1 className={"pb-1"}>Silicon utilities</h1>
            <p className={"text-muted fs-lg mb-2"}>Custom Silicon classes with a purpose to reduce the frequency of highly repetitive declarations.</p>
          </div>
          <span className={"badge bg-warning mb-2"}>Silicon component</span>
        </div> 
        

        {/* Faded background colors */}
        <section id={"bg-faded"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Faded background colors</h2>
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
              <div className={"bg-faded-primary p-4 text-center mb-4"}>
                <h5 className={"text-primary mb-0 py-2"}>Primary faded background</h5>
              </div>
              <div className={"bg-secondary p-4 text-center mb-4"}>
                <h5 className={"mb-0 py-2"}>Secondary background</h5>
              </div>
              <div className={"bg-faded-success p-4 text-center mb-4"}>
                <h5 className={"text-success mb-0 py-2"}>Success faded background</h5>
              </div>
              <div className={"bg-faded-warning p-4 text-center mb-4"}>
                <h5 className={"text-warning mb-0 py-2"}>Warning faded background</h5>
              </div>
              <div className={"bg-faded-danger p-4 text-center mb-4"}>
                <h5 className={"text-danger mb-0 py-2"}>Danger faded background</h5>
              </div>
              <div className={"bg-faded-info p-4 text-center mb-4"}>
                <h5 className={"text-info mb-0 py-2"}>Info faded background</h5>
              </div>
              <div className={"bg-faded-dark p-4 text-center"}>
                <h5 className={"text-dark mb-0 py-2"}>Dark faded background</h5>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary faded background -->\n<div class=\"bg-faded-primary\">...</div>\n\n<!-- Secondary background -->\n<div class=\"bg-secondary\">...</div>\n\n<!-- Success faded background -->\n<div class=\"bg-faded-success\">...</div>\n\n<!-- Warning faded background -->\n<div class=\"bg-faded-warning\">...</div>\n\n<!-- Danger faded background -->\n<div class=\"bg-faded-danger\">...</div>\n\n<!-- Info faded background -->\n<div class=\"bg-faded-info\">...</div>\n\n<!-- Dark faded background -->\n<div class=\"bg-faded-dark\">...</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Gradient background */}
        <section id={"bg-gradient"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Gradient background</h2>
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
              <div className={"bg-gradient-primary p-4 text-center"}>
                <h5 className={"text-light mb-0 py-2"}>Gradient background</h5>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Gradient background -->\n<div class=\"bg-gradient-primary\">...</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Translucent image overlay */}
        <section id={"image-overlay"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Translucent image overlay</h2>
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
              <div className={"row g-3"}>
                <div className={"col-md-4 col-sm-6"}>
                  <div className={"position-relative bg-size-cover py-5"} style={{ "backgroundImage": "url(/assets/img/blog/podcasts/02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-60"}></span>
                    <div className={"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5"}>Primary overlay</div>
                  </div>
                </div>
                <div className={"col-md-4 col-sm-6"}>
                  <div className={"position-relative bg-size-cover py-5"} style={{ "backgroundImage": "url(/assets/img/blog/podcasts/02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-success opacity-60"}></span>
                    <div className={"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5"}>Success overlay</div>
                  </div>
                </div>
                <div className={"col-md-4 col-sm-6"}>
                  <div className={"position-relative bg-size-cover py-5"} style={{ "backgroundImage": "url(/assets/img/blog/podcasts/02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-warning opacity-60"}></span>
                    <div className={"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5"}>Warning overlay</div>
                  </div>
                </div>
                <div className={"col-md-4 col-sm-6"}>
                  <div className={"position-relative bg-size-cover py-5"} style={{ "backgroundImage": "url(/assets/img/blog/podcasts/02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-danger opacity-60"}></span>
                    <div className={"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5"}>Danger overlay</div>
                  </div>
                </div>
                <div className={"col-md-4 col-sm-6"}>
                  <div className={"position-relative bg-size-cover py-5"} style={{ "backgroundImage": "url(/assets/img/blog/podcasts/02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-info opacity-60"}></span>
                    <div className={"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5"}>Info overlay</div>
                  </div>
                </div>
                <div className={"col-md-4 col-sm-6"}>
                  <div className={"position-relative bg-size-cover py-5"} style={{ "backgroundImage": "url(/assets/img/blog/podcasts/02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-60"}></span>
                    <div className={"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5"}>Dark overlay</div>
                  </div>
                </div>
                <div className={"col-md-4 col-sm-6"}>
                  <div className={"position-relative bg-white bg-size-cover py-5"} style={{ "backgroundImage": "url(/assets/img/blog/podcasts/02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-white opacity-60"}></span>
                    <div className={"position-relative fw-bold text-dark text-center zindex-5 py-5"}>White overlay</div>
                  </div>
                </div>
                <div className={"col-md-4 col-sm-6"}>
                  <div className={"position-relative bg-size-cover py-5"} style={{ "backgroundImage": "url(/assets/img/blog/podcasts/02.jpg)" }}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-60"}></span>
                    <div className={"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5"}>Gradient overlay</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary overlay -->\n<div class=\"position-relative bg-size-cover py-5\" style=\"background-image: url(assets/img/blog/podcasts/02.jpg);\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-60\"></span>\n  <div class=\"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5\">Primary overlay</div>\n</div>\n\n<!-- Success overlay -->\n<div class=\"position-relative bg-size-cover py-5\" style=\"background-image: url(assets/img/blog/podcasts/02.jpg);\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-success opacity-60\"></span>\n  <div class=\"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5\">Success overlay</div>\n</div>\n\n<!-- Warning overlay -->\n<div class=\"position-relative bg-size-cover py-5\" style=\"background-image: url(assets/img/blog/podcasts/02.jpg);\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-warning opacity-60\"></span>\n  <div class=\"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5\">Warning overlay</div>\n</div>\n\n<!-- Danger overlay -->\n<div class=\"position-relative bg-size-cover py-5\" style=\"background-image: url(assets/img/blog/podcasts/02.jpg);\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-danger opacity-60\"></span>\n  <div class=\"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5\">Danger overlay</div>\n</div>\n\n<!-- Info overlay -->\n<div class=\"position-relative bg-size-cover py-5\" style=\"background-image: url(assets/img/blog/podcasts/02.jpg);\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-info opacity-60\"></span>\n  <div class=\"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5\">Info overlay</div>\n</div>\n\n<!-- Dark overlay -->\n<div class=\"position-relative bg-size-cover py-5\" style=\"background-image: url(assets/img/blog/podcasts/02.jpg);\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-60\"></span>\n  <div class=\"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5\">Dark overlay</div>\n</div>\n\n<!-- White overlay -->\n<div class=\"position-relative bg-white bg-size-cover py-5\" style=\"background-image: url(assets/img/blog/podcasts/02.jpg);\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-white opacity-60\"></span>\n  <div class=\"position-relative fw-bold text-dark text-center zindex-5 py-5\">White overlay</div>\n</div>\n\n<!-- Gradient overlay -->\n<div class=\"position-relative bg-size-cover py-5\" style=\"background-image: url(assets/img/blog/podcasts/02.jpg);\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-60\"></span>\n  <div class=\"position-relative fw-bold text-white text-shadow text-center zindex-5 py-5\">Gradient overlay</div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Gradient text */}
        <section id={"gradient-text"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Gradient text</h2>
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
              <h2 className={"display-4 mb-0"}><span className={"text-gradient-primary"}>I'm a gradient text</span></h2>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Gradient text -->\n<h2 class=\"display-4 mb-0\"><span class=\"text-gradient-primary\">I'm a gradient text</span></h2>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Text shadow */}
        <section id={"text-shadow"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Text shadow</h2>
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
              <h2 className={"display-4 text-white text-shadow mb-0"}>Text shadow</h2>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Text shadow example -->\n<h2 class=\"display-4 text-white text-shadow mb-0\">Text shadow</h2>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Opacity */}
        <section id={"opacity"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Opacity</h2>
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
              <div className={"d-flex flex-wrap pt-2"}>
                <span className={"text-dark opacity-10 mb-3 me-4"}>Opacity 10%</span>
                <span className={"text-dark opacity-15 mb-3 me-4"}>Opacity 15%</span>
                <span className={"text-dark opacity-25 mb-3 me-4"}>Opacity 25%</span>
                <span className={"text-dark opacity-35 mb-3 me-4"}>Opacity 35%</span>
                <span className={"text-dark opacity-40 mb-3 me-4"}>Opacity 40%</span>
                <span className={"text-dark opacity-50 mb-3 me-4"}>Opacity 50%</span>
                <span className={"text-dark opacity-60 mb-3 me-4"}>Opacity 60%</span>
                <span className={"text-dark opacity-70 mb-3 me-4"}>Opacity 70%</span>
                <span className={"text-dark opacity-75 mb-3 me-4"}>Opacity 75%</span>
                <span className={"text-dark opacity-80 mb-3 me-4"}>Opacity 80%</span>
                <span className={"text-dark opacity-90 mb-3 me-4"}>Opacity 90%</span>
                <span className={"text-dark opacity-100 mb-3"}>Opacity 100%</span>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Opacity -->\n<div class=\"opacity-10\">...</div>\n<div class=\"opacity-15\">...</div>\n<div class=\"opacity-25\">...</div>\n<div class=\"opacity-35\">...</div>\n<div class=\"opacity-40\">...</div>\n<div class=\"opacity-50\">...</div>\n<div class=\"opacity-60\">...</div>\n<div class=\"opacity-70\">...</div>\n<div class=\"opacity-75\">...</div>\n<div class=\"opacity-80\">...</div>\n<div class=\"opacity-90\">...</div>\n<div class=\"opacity-100\">...</div>"}</code></pre>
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
          <a href={"#bg-faded"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Faded background colors</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#bg-gradient"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Gradient background</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#image-overlay"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Translucent image overlay</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gradient-text"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Gradient text</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#text-shadow"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Text shadow</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#opacity"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Opacity</a>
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
