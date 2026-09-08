import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/cards.html. Original HTML was not modified. */
export default function Cards(): JSX.Element {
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
                <a href={"cards.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Cards</a>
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
            <h1 className={"pb-1"}>Cards</h1>
            <p className={"text-muted fs-lg mb-2"}>Flexible and extensible content container.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/card/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Basic example */}
        <section id={"cards-basic"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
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
              <div className={"card"} style={{ "maxWidth": "20rem" }}>
                <div className={"card-body"}>
                  <h5 className={"card-title"}>Card title</h5>
                  <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Basic card example -->\n<div class=\"card\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Alternative style */}
        <section id={"cards-alt"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Alternative style</h2>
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
              <div className={"d-sm-flex"}>
                <div className={"card border-0 shadow-sm mb-4 mb-sm-0 me-sm-4"} style={{ "maxWidth": "20rem" }}>
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
                <div className={"card shadow-sm"} style={{ "maxWidth": "20rem" }}>
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Alternative card style: no border + shadow -->\n<div class=\"card border-0 shadow-sm\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>\n\n<!-- Alternative card style: border + shadow -->\n<div class=\"card shadow-sm\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Hover effect */}
        <section id={"cards-hover"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Hover effect</h2>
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
              <div className={"d-sm-flex mb-4"}>
                <div className={"card card-hover mb-4 mb-sm-0 me-sm-4"} style={{ "maxWidth": "20rem" }}>
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
                <div className={"card border-0 shadow-sm card-hover"} style={{ "maxWidth": "20rem" }}>
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
              </div>
              <div className={"d-sm-flex"}>
                <div className={"card border-0 shadow-sm card-hover card-hover-primary mb-4 mb-sm-0 me-sm-4"} style={{ "maxWidth": "20rem" }}>
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
                <div className={"card border-primary card-hover"} style={{ "maxWidth": "20rem" }}>
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Default card hover effect -->\n<div class=\"card card-hover\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>\n\n<!-- No border + shadow card hover effect -->\n<div class=\"card border-0 shadow-sm card-hover\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>\n\n<!-- Primary background on hover -->\n<div class=\"card border-0 shadow-sm card-hover card-hover-primary\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>\n\n<!-- Primary shadow on hover -->\n<div class=\"card border-primary card-hover\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Image top / bottom */}
        <section id={"cards-image-position"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Image top / bottom</h2>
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
              <div className={"d-sm-flex"}>
                <div className={"card mb-4 mb-sm-0 me-sm-4"} style={{ "maxWidth": "20rem" }}>
                  <img className={"card-img-top"} src={"/assets/img/landing/financial/services/01.jpg"} alt={"Card image"} />
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
                <div className={"card"} style={{ "maxWidth": "20rem" }}>
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                  <img className={"card-img-bottom"} src={"/assets/img/landing/financial/services/03.jpg"} alt={"Card image"} />
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Image on top -->\n<div class=\"card\">\n  <img src=\"assets/img/landing/financial/services/01.jpg\" class=\"card-img-top\" alt=\"Card image\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>\n\n<!-- Image on bottom -->\n<div class=\"card\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n  <img src=\"assets/img/landing/financial/services/03.jpg\" class=\"card-img-bottom\" alt=\"Card image\">\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Horizontal layout */}
        <section id={"cards-horizontal"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Horizontal layout</h2>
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
              <div className={"card overflow-hidden mb-4"} style={{ "maxWidth": "42rem" }}>
                <div className={"row g-0"}>
                  <div className={"col-sm-4 bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/team/01.jpg)", "minHeight": "12rem" }}></div>
                  <div className={"col-sm-8"}>
                    <div className={"card-body"}>
                      <h5 className={"card-title"}>Card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"card overflow-hidden"} style={{ "maxWidth": "42rem" }}>
                <div className={"row g-0"}>
                  <div className={"col-sm-4 order-sm-2 bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/team/02.jpg)", "minHeight": "12rem" }}></div>
                  <div className={"col-sm-8 order-sm-1"}>
                    <div className={"card-body"}>
                      <h5 className={"card-title"}>Card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Horizontal card: Image on the left -->\n<div class=\"card overflow-hidden\">\n  <div class=\"row g-0\">\n    <div class=\"col-sm-4 bg-repeat-0 bg-size-cover\" style=\"background-image: url(assets/img/team/01.jpg); min-height: 12rem;\"></div>\n    <div class=\"col-sm-8\">\n      <div class=\"card-body\">\n        <h5 class=\"card-title\">Card title</h5>\n        <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n        <a class=\"btn btn-sm btn-primary\" href=\"#\">Go somewhere</a>\n      </div>\n    </div>\n  </div>\n</div>\n\n<!-- Horizontal card: Image on the right -->\n<div class=\"card overflow-hidden\">\n  <div class=\"row g-0\">\n    <div class=\"col-sm-4 order-sm-2 bg-repeat-0 bg-size-cover\" style=\"background-image: url(assets/img/team/02.jpg); min-height: 12rem;\"></div>\n    <div class=\"col-sm-8 order-sm-1\">\n      <div class=\"card-body\">\n        <h5 class=\"card-title\">Card title</h5>\n        <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n        <a class=\"btn btn-sm btn-primary\" href=\"#\">Go somewhere</a>\n      </div>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Header and footer */}
        <section id={"cards-header-footer"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Header and footer</h2>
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
              <div className={"card text-center"} style={{ "maxWidth": "42rem" }}>
                <div className={"card-header"}>Featured</div>
                <div className={"card-body"}>
                  <h4 className={"card-title"}>Special title treatment</h4>
                  <p className={"card-text"}>With supporting text below as a natural lead-in to additional content.</p><a className={"btn btn-primary"} href={"#"}>Go somewhere</a>
                </div>
                <div className={"card-footer fs-sm text-muted"}>3 days ago</div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Header and footer -->\n<div class=\"card text-center\">\n  <div class=\"card-header\">Featured</div>\n  <div class=\"card-body\">\n    <h4 class=\"card-title\">Special title treatment</h4>\n    <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\n    <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\n  </div>\n  <div class=\"card-footer fs-sm text-muted\">3 days ago</div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Text alignment */}
        <section id={"cards-text-alignment"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Text alignment</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview7"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview7"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html7"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html7"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview7"} role={"tabpanel"}>
              <div className={"row"}>
                <div className={"col-md-4 mb-4 mb-md-0"}>
                  <div className={"card"}>
                    <div className={"card-body"}>
                      <h5 className={"card-title"}>Card title</h5>
                      <p className={"card-text fs-sm"}>With supporting text below as a natural lead-in to additional content.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                    </div>
                  </div>
                </div>
                <div className={"col-md-4 mb-4 mb-md-0"}>
                  <div className={"card text-center"}>
                    <div className={"card-body"}>
                      <h5 className={"card-title"}>Card title</h5>
                      <p className={"card-text fs-sm"}>With supporting text below as a natural lead-in to additional content.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                    </div>
                  </div>
                </div>
                <div className={"col-md-4"}>
                  <div className={"card text-end"}>
                    <div className={"card-body"}>
                      <h5 className={"card-title"}>Card title</h5>
                      <p className={"card-text fs-sm"}>With supporting text below as a natural lead-in to additional content.</p><a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html7"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Left aligned (default) -->\n<div class=\"card\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">With supporting text below as a natural lead-in to additional content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>\n\n<!-- Center aligned -->\n<div class=\"card text-center\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">With supporting text below as a natural lead-in to additional content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>\n\n<!-- Right aligned -->\n<div class=\"card text-end\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm\">With supporting text below as a natural lead-in to additional content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Navigation: Tabs */}
        <section id={"cards-nav-tabs"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Navigation: Tabs</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview8"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview8"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html8"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html8"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview8"} role={"tabpanel"}>
              <div className={"card text-center"} style={{ "maxWidth": "42rem" }}>
                <div className={"card-header"}>
                  <ul className={"nav nav-tabs card-header-tabs"} role={"tablist"}>
                    <li className={"nav-item"}>
                      <a className={"nav-link active"} href={"#"} data-bs-toggle={"tab"} role={"tab"}>Active</a>
                    </li>
                    <li className={"nav-item"}>
                      <a className={"nav-link"} href={"#"} data-bs-toggle={"tab"} role={"tab"}>Link</a>
                    </li>
                    <li className={"nav-item"}>
                      <a className={"nav-link disabled"} href={"#"} data-bs-toggle={"tab"} role={"tab"}>Disabled</a>
                    </li>
                  </ul>
                </div>
                <div className={"card-body"}>
                  <h4 className={"card-title"}>Special title treatment</h4>
                  <p className={"card-text"}>With supporting text below as a natural lead-in to additional content.</p><a className={"btn btn-primary"} href={"#"}>Go somewhere</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html8"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Tabs inside card header -->\n<div class=\"card text-center\">\n  <div class=\"card-header\">\n    <ul class=\"nav nav-tabs card-header-tabs\">\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link active\" data-bs-toggle=\"tab\" role=\"tab\">Active</a>\n      </li>\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link\" data-bs-toggle=\"tab\" role=\"tab\">Link</a>\n      </li>\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link disabled\" data-bs-toggle=\"tab\" role=\"tab\">Disabled</a>\n      </li>\n    </ul>\n  </div>\n  <div class=\"card-body\">\n    <h4 class=\"card-title\">Special title treatment</h4>\n    <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\n    <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Navigation: Alt tabs */}
        <section id={"cards-nav-tabs-alt"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Navigation: Alt tabs</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview14"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview14"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html14"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html14"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview14"} role={"tabpanel"}>
              <div className={"card text-center"} style={{ "maxWidth": "42rem" }}>
                <div className={"card-header"}>
                  <ul className={"nav nav-tabs-alt card-header-tabs"} role={"tablist"}>
                    <li className={"nav-item"}>
                      <a className={"nav-link active"} href={"#"} data-bs-toggle={"tab"} role={"tab"}>Active</a>
                    </li>
                    <li className={"nav-item"}>
                      <a className={"nav-link"} href={"#"} data-bs-toggle={"tab"} role={"tab"}>Link</a>
                    </li>
                    <li className={"nav-item"}>
                      <a className={"nav-link disabled"} href={"#"} data-bs-toggle={"tab"} role={"tab"}>Disabled</a>
                    </li>
                  </ul>
                </div>
                <div className={"card-body"}>
                  <h4 className={"card-title"}>Special title treatment</h4>
                  <p className={"card-text"}>With supporting text below as a natural lead-in to additional content.</p><a className={"btn btn-primary"} href={"#"}>Go somewhere</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html14"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Alternative style tabs inside card header -->\n<div class=\"card text-center\">\n  <div class=\"card-header\">\n    <ul class=\"nav nav-tabs-alt card-header-tabs\">\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link active\" data-bs-toggle=\"tab\" role=\"tab\">Active</a>\n      </li>\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link\" data-bs-toggle=\"tab\" role=\"tab\">Link</a>\n      </li>\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link disabled\" data-bs-toggle=\"tab\" role=\"tab\">Disabled</a>\n      </li>\n    </ul>\n  </div>\n  <div class=\"card-body\">\n    <h4 class=\"card-title\">Special title treatment</h4>\n    <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\n    <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Navigation: Pills */}
        <section id={"cards-nav-pills"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Navigation: Pills</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview9"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview9"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html9"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html9"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview9"} role={"tabpanel"}>
              <div className={"card text-center"} style={{ "maxWidth": "42rem" }}>
                <div className={"card-header"}>
                  <ul className={"nav nav-pills card-header-pills"}>
                    <li className={"nav-item"}><a className={"nav-link active"} href={"#"}>Active</a></li>
                    <li className={"nav-item"}><a className={"nav-link"} href={"#"}>Link</a></li>
                    <li className={"nav-item"}><a className={"nav-link disabled"} href={"#"}>Disabled</a></li>
                  </ul>
                </div>
                <div className={"card-body"}>
                  <h4 className={"card-title"}>Special title treatment</h4>
                  <p className={"card-text"}>With supporting text below as a natural lead-in to additional content.</p><a className={"btn btn-primary"} href={"#"}>Go somewhere</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html9"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Pills inside card header -->\n<div class=\"card text-center\">\n  <div class=\"card-header\">\n    <ul class=\"nav nav-pills card-header-pills\">\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link active\">Active</a>\n      </li>\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link\">Link</a>\n      </li>\n      <li class=\"nav-item\">\n        <a href=\"#\" class=\"nav-link disabled\">Disabled</a>\n      </li>\n    </ul>\n  </div>\n  <div class=\"card-body\">\n    <h4 class=\"card-title\">Special title treatment</h4>\n    <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\n    <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* List group inside card */}
        <section id={"cards-list-group"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>List group inside card</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview10"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview10"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html10"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html10"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview10"} role={"tabpanel"}>
              <div className={"row"}>
                <div className={"col-md-6"}>
                  <div className={"card mb-4 mb-md-0"}>
                    <div className={"card-body"}>
                      <h5 className={"card-title"}>Card title</h5>
                      <p className={"card-text fs-sm text-muted"}>Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                    </div>
                    <ul className={"list-group list-group-flush"}>
                      <li className={"list-group-item"}>Cras justo odio</li>
                      <li className={"list-group-item"}>Dapibus ac facilisis in</li>
                      <li className={"list-group-item"}>Vestibulum at eros</li>
                    </ul>
                    <div className={"card-body"}>
                      <a className={"btn btn-primary"} href={"#"}>Go somewhere</a>
                    </div>
                  </div>
                </div>
                <div className={"col-md-6"}>
                  <div className={"card"}>
                    <div className={"card-body"}>
                      <h5 className={"card-title"}>Card title</h5>
                      <p className={"card-text fs-sm text-muted"}>Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                    </div>
                    <div className={"list-group list-group-flush"}>
                      <a className={"list-group-item list-group-item-action"} href={"#"}>Cras justo odio</a>
                      <a className={"list-group-item list-group-item-action"} href={"#"}>Dapibus ac facilisis in</a>
                      <a className={"list-group-item list-group-item-action"} href={"#"}>Vestibulum at eros</a>
                    </div>
                    <div className={"card-body"}>
                      <a className={"btn btn-primary"} href={"#"}>Go somewhere</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html10"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Simple list group inside card -->\n<div class=\"card\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm text-muted\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n  <ul class=\"list-group list-group-flush\">\n    <li class=\"list-group-item\">Cras justo odio</li>\n    <li class=\"list-group-item\">Dapibus ac facilisis in</li>\n    <li class=\"list-group-item\">Vestibulum at eros</li>\n  </ul>\n  <div class=\"card-body\">\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>\n\n<!-- Actionable list group inside card -->\n<div class=\"card\">\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card title</h5>\n    <p class=\"card-text fs-sm text-muted\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n  <div class=\"list-group list-group-flush\">\n    <a href=\"#\" class=\"list-group-item list-group-item-action\">Cras justo odio</a>\n    <a href=\"#\" class=\"list-group-item list-group-item-action\">Dapibus ac facilisis in</a>\n    <a href=\"#\" class=\"list-group-item list-group-item-action\">Vestibulum at eros</a>\n  </div>\n  <div class=\"card-body\">\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Card styles: Solid background */}
        <section id={"cards-bg-solid"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Card styles: Solid background</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview11"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview11"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html11"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html11"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview11"} role={"tabpanel"}>
              <div className={"row g-4"} style={{ "maxWidth": "58rem" }}>
                <div className={"col-sm-6"}>
                  <div className={"card text-white bg-primary"}>
                    <div className={"card-header border-light"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-white"}>Primary card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card bg-secondary"}>
                    <div className={"card-header"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title"}>Secondary card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card text-white bg-success"}>
                    <div className={"card-header border-light"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-white"}>Success card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card text-white bg-danger"}>
                    <div className={"card-header border-light"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-white"}>Danger card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card text-white bg-warning"}>
                    <div className={"card-header border-light"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-white"}>Warning card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card text-white bg-info"}>
                    <div className={"card-header border-light"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-white"}>Info card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card text-white bg-dark"}>
                    <div className={"card-header border-light"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-white"}>Dark card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card text-white bg-gradient-primary"}>
                    <div className={"card-header border-light"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-white"}>Gradient card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html11"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary card -->\n<div class=\"card text-white bg-primary\">\n  <div class=\"card-header border-light\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-white\">Primary card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n</div>\n\n<!-- Secondary card -->\n<div class=\"card bg-secondary\">\n  <div class=\"card-header\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Secondary card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n</div>\n\n<!-- Success card -->\n<div class=\"card text-white bg-success\">\n  <div class=\"card-header border-light\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-white\">Success card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n</div>\n\n<!-- Danger card -->\n<div class=\"card text-white bg-danger\">\n  <div class=\"card-header border-light\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-white\">Danger card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n</div>\n\n<!-- Warning card -->\n<div class=\"card text-white bg-warning\">\n  <div class=\"card-header border-light\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-white\">Warning card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n</div>\n\n<!-- Info card -->\n<div class=\"card text-white bg-info\">\n  <div class=\"card-header border-light\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-white\">Info card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n</div>\n\n<!-- Dark card -->\n<div class=\"card text-white bg-dark\">\n  <div class=\"card-header border-light\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-white\">Dark card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n</div>\n\n<!-- Gradient card -->\n<div class=\"card text-white bg-gradient-primary\">\n  <div class=\"card-header border-light\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-white\">Gradient card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Card styles: Faded background, border and color */}
        <section id={"cards-bg-faded"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Card styles: Faded background, border and color</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview12"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview12"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html12"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html12"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview12"} role={"tabpanel"}>
              <div className={"row g-4"} style={{ "maxWidth": "58rem" }}>
                <div className={"col-sm-6"}>
                  <div className={"card border-primary bg-faded-primary"}>
                    <div className={"card-header border-primary text-primary"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-primary"}>Primary card title</h5>
                      <p className={"card-text fs-sm text-primary"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card bg-faded-success border-success"}>
                    <div className={"card-header border-success text-success"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-success"}>Success card title</h5>
                      <p className={"card-text fs-sm text-success"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card bg-faded-danger border-danger"}>
                    <div className={"card-header border-danger text-danger"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-danger"}>Danger card title</h5>
                      <p className={"card-text fs-sm text-danger"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card bg-faded-warning border-warning"}>
                    <div className={"card-header border-warning text-warning"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-warning"}>Warning card title</h5>
                      <p className={"card-text fs-sm text-warning"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card bg-faded-info border-info"}>
                    <div className={"card-header border-info text-info"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-info"}>Info card title</h5>
                      <p className={"card-text fs-sm text-info"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card bg-faded-dark border-dark"}>
                    <div className={"card-header border-dark text-dark"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-dark"}>Dark card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html12"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary card -->\n<div class=\"card border-primary bg-faded-primary\">\n  <div class=\"card-header border-primary text-primary\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-primary\">Primary card title</h5>\n    <p class=\"card-text fs-sm text-primary\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Success card -->\n<div class=\"card bg-faded-success border-success\">\n  <div class=\"card-header border-success text-success\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-success\">Success card title</h5>\n    <p class=\"card-text fs-sm text-success\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Danger card -->\n<div class=\"card bg-faded-danger border-danger\">\n  <div class=\"card-header border-danger text-danger\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-danger\">Danger card title</h5>\n    <p class=\"card-text fs-sm text-danger\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Warning card -->\n<div class=\"card bg-faded-warning border-warning\">\n  <div class=\"card-header border-warning text-warning\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-warning\">Warning card title</h5>\n    <p class=\"card-text fs-sm text-warning\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Info card -->\n<div class=\"card bg-faded-info border-info\">\n  <div class=\"card-header border-info text-info\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-info\">Info card title</h5>\n    <p class=\"card-text fs-sm text-info\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Dark card -->\n<div class=\"card bg-faded-dark border-dark\">\n  <div class=\"card-header border-dark text-dark\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-dark\">Dark card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Card styles: Border and color */}
        <section id={"cards-border-color"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Card styles: Border and color</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview13"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview13"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html13"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html13"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview13"} role={"tabpanel"}>
              <div className={"row g-4"} style={{ "maxWidth": "58rem" }}>
                <div className={"col-sm-6"}>
                  <div className={"card border-primary"}>
                    <div className={"card-header border-primary text-primary"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-primary"}>Primary card title</h5>
                      <p className={"card-text fs-sm text-primary"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card border-success"}>
                    <div className={"card-header border-success text-success"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-success"}>Success card title</h5>
                      <p className={"card-text fs-sm text-success"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card border-danger"}>
                    <div className={"card-header border-danger text-danger"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-danger"}>Danger card title</h5>
                      <p className={"card-text fs-sm text-danger"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card border-warning"}>
                    <div className={"card-header border-warning text-warning"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-warning"}>Warning card title</h5>
                      <p className={"card-text fs-sm text-warning"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card border-info"}>
                    <div className={"card-header border-info text-info"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-info"}>Info card title</h5>
                      <p className={"card-text fs-sm text-info"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6"}>
                  <div className={"card border-dark"}>
                    <div className={"card-header border-dark text-dark"}>Header</div>
                    <div className={"card-body"}>
                      <h5 className={"card-title text-dark"}>Dark card title</h5>
                      <p className={"card-text fs-sm"}>Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html13"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary card -->\n<div class=\"card border-primary\">\n  <div class=\"card-header border-primary text-primary\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-primary\">Primary card title</h5>\n    <p class=\"card-text fs-sm text-primary\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Success card -->\n<div class=\"card border-success\">\n  <div class=\"card-header border-success text-success\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-success\">Success card title</h5>\n    <p class=\"card-text fs-sm text-success\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Danger card -->\n<div class=\"card border-danger\">\n  <div class=\"card-header border-danger text-danger\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-danger\">Danger card title</h5>\n    <p class=\"card-text fs-sm text-danger\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Warning card -->\n<div class=\"card border-warning\">\n  <div class=\"card-header border-warning text-warning\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-warning\">Warning card title</h5>\n    <p class=\"card-text fs-sm text-warning\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Info card -->\n<div class=\"card border-info\">\n  <div class=\"card-header border-info text-info\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-info\">Info card title</h5>\n    <p class=\"card-text fs-sm text-info\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>\n\n<!-- Dark card -->\n<div class=\"card border-dark\">\n  <div class=\"card-header border-dark text-dark\">Header</div>\n  <div class=\"card-body\">\n    <h5 class=\"card-title text-dark\">Dark card title</h5>\n    <p class=\"card-text fs-sm\">Some quick example text to build on the card title and make up the bulk of the card's content within card's body.</p>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Card group */}
        <section id={"cards-group"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Card group</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview15"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview15"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html15"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html15"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview15"} role={"tabpanel"}>
              <div className={"card-group"}>
                <div className={"card"}>
                  <img className={"card-img-top"} src={"/assets/img/landing/financial/services/01.jpg"} alt={"Card image"} />
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                  </div>
                  <div className={"card-footer border-top-0 pt-0"}>
                    <a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
                <div className={"card"}>
                  <img className={"card-img-top"} src={"/assets/img/landing/financial/services/02.jpg"} alt={"Card image"} />
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>This card has supporting text below as a natural lead-in to additional content.</p>
                  </div>
                  <div className={"card-footer border-top-0 pt-0"}>
                    <a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
                <div className={"card"}>
                  <img className={"card-img-top"} src={"/assets/img/landing/financial/services/03.jpg"} alt={"Card image"} />
                  <div className={"card-body"}>
                    <h5 className={"card-title"}>Card title</h5>
                    <p className={"card-text fs-sm"}>This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.</p>
                  </div>
                  <div className={"card-footer border-top-0 pt-0"}>
                    <a className={"btn btn-sm btn-primary"} href={"#"}>Go somewhere</a>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html15"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Card group -->\n<div class=\"card-group\">\n\n  <!-- Card -->\n  <div class=\"card\">\n    <img class=\"card-img-top\" src=\"assets/img/landing/financial/services/01.jpg\" alt=\"Card image\">\n    <div class=\"card-body\">\n      <h5 class=\"card-title\">Card title</h5>\n      <p class=\"card-text fs-sm\">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>\n    </div>\n    <div class=\"card-footer border-top-0 pt-0\">\n      <a class=\"btn btn-sm btn-primary\" href=\"#\">Go somewhere</a>\n    </div>\n  </div>\n\n  <!-- Card -->\n  <div class=\"card\">\n    <img class=\"card-img-top\" src=\"assets/img/landing/financial/services/02.jpg\" alt=\"Card image\">\n    <div class=\"card-body\">\n      <h5 class=\"card-title\">Card title</h5>\n      <p class=\"card-text fs-sm\">This card has supporting text below as a natural lead-in to additional content.</p>\n    </div>\n    <div class=\"card-footer border-top-0 pt-0\">\n      <a class=\"btn btn-sm btn-primary\" href=\"#\">Go somewhere</a>\n    </div>\n  </div>\n\n  <!-- Card -->\n  <div class=\"card\">\n    <img class=\"card-img-top\" src=\"assets/img/landing/financial/services/03.jpg\" alt=\"Card image\">\n    <div class=\"card-body\">\n      <h5 class=\"card-title\">Card title</h5>\n      <p class=\"card-text fs-sm\">This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.</p>\n    </div>\n    <div class=\"card-footer border-top-0 pt-0\">\n      <a class=\"btn btn-sm btn-primary\" href=\"#\">Go somewhere</a>\n    </div>\n  </div>\n</div>"}</code></pre>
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
          <a href={"#cards-basic"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Basic example</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-alt"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Alternative style</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-hover"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Hover effect</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-image-position"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Image top / bottom</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-horizontal"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Horizontal layout</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-header-footer"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Header and footer</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-text-alignment"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Text alignment</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-nav-tabs"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Navigation: Tabs</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-nav-tabs-alt"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Navigation: Alt tabs</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-nav-pills"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Navigation: Pills</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-list-group"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>List group inside card</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-bg-solid"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Card styles: Solid background</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-bg-faded"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Card styles: Faded background, border and color</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-border-color"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Card styles: Border and color</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#cards-group"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Card group</a>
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
