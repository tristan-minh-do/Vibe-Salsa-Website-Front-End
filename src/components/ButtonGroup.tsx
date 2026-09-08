import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/button-group.html. Original HTML was not modified. */
export default function ButtonGroup(): JSX.Element {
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
                <a href={"button-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Button group</a>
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
            <h1 className={"pb-1"}>Button group</h1>
            <p className={"text-muted fs-lg mb-2"}>Groups a series of buttons together on a single line.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/button-group/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Basic example */}
        <section id={"btn-group-basic"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview1"} role={"tabpanel"}>
              <div className={"btn-group my-2 me-2"} role={"group"} aria-label={"Solid button group"}>
                <button className={"btn btn-primary"} type={"button"}>Left</button>
                <button className={"btn btn-primary"} type={"button"}>Middle</button>
                <button className={"btn btn-primary"} type={"button"}>Right</button>
              </div>
              <div className={"btn-group my-2 me-2"} role={"group"} aria-label={"Outline button group"}>
                <button className={"btn btn-outline-primary"} type={"button"}>Left</button>
                <button className={"btn btn-outline-primary"} type={"button"}>Middle</button>
                <button className={"btn btn-outline-primary"} type={"button"}>Right</button>
              </div><br />
              <div className={"btn-group my-2 me-2"} role={"group"} aria-label={"Pill solid button group"}>
                <button className={"btn btn-secondary"} type={"button"}>Left</button>
                <button className={"btn btn-secondary"} type={"button"}>Middle</button>
                <button className={"btn btn-secondary"} type={"button"}>Right</button>
              </div>
              <div className={"btn-group my-2 me-2"} role={"group"} aria-label={"Pill outline button group"}>
                <button className={"btn btn-outline-secondary"} type={"button"}>Left</button>
                <button className={"btn btn-outline-secondary"} type={"button"}>Middle</button>
                <button className={"btn btn-outline-secondary"} type={"button"}>Right</button>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Solid button group -->\n<div class=\"btn-group\" role=\"group\" aria-label=\"Solid button group\">\n  <button type=\"button\" class=\"btn btn-primary\">Left</button>\n  <button type=\"button\" class=\"btn btn-primary\">Middle</button>\n  <button type=\"button\" class=\"btn btn-primary\">Right</button>\n</div>\n\n<!-- Outline button group -->\n<div class=\"btn-group\" role=\"group\" aria-label=\"Outline button group\">\n  <button type=\"button\" class=\"btn btn-outline-primary\">Left</button>\n  <button type=\"button\" class=\"btn btn-outline-primary\">Middle</button>\n  <button type=\"button\" class=\"btn btn-outline-primary\">Right</button>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Button toolbar */}
        <section id={"btn-group-toolbar"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Button toolbar</h2>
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
              <div className={"btn-toolbar mb-3"} role={"toolbar"} aria-label={"Settings toolbar"}>
                <div className={"btn-group me-2 mb-2"} role={"group"} aria-label={"Settings group"}>
                  <button className={"btn btn-dark btn-icon"} type={"button"} aria-label={"Undo"}>
                    <i className={"bx bx-undo"}></i>
                  </button>
                  <button className={"btn btn-secondary btn-icon"} type={"button"} aria-label={"Font"}>
                    <i className={"bx bx-font-family"}></i>
                  </button>
                  <button className={"btn btn-secondary btn-icon"} type={"button"} aria-label={"Share"}><i className={"bx bx-share-alt"}></i></button>
                  <button className={"btn btn-secondary btn-icon"} type={"button"} aria-label={"Expand"}><i className={"bx bx-fullscreen"}></i></button>
                </div>
                <div className={"btn-group me-2 mb-2"} role={"group"} aria-label={"Apply settings"}>
                  <button className={"btn btn-success"} type={"button"}>
                    <i className={"bx bx-check fs-5 lh-1 me-2"}></i>
                    Apply
                  </button>
                </div>
                <div className={"btn-group mb-2"} role={"group"} aria-label={"Delete settings"}>
                  <button className={"btn btn-outline-danger btn-icon"} type={"button"} aria-label={"Delete"}><i className={"bx bx-trash"}></i></button>
                </div>
              </div>
              <div className={"btn-toolbar"} role={"toolbar"} aria-label={"Toolbar with button groups"}>
                <div className={"btn-group me-2"} role={"group"} aria-label={"First group"}>
                  <button className={"btn btn-outline-secondary"} type={"button"}>1</button>
                  <button className={"btn btn-outline-secondary"} type={"button"}>2</button>
                  <button className={"btn btn-outline-secondary"} type={"button"}>3</button>
                </div>
                <div className={"btn-group me-2"} role={"group"} aria-label={"Second group"}>
                  <button className={"btn btn-outline-secondary"} type={"button"}>4</button>
                  <button className={"btn btn-outline-secondary"} type={"button"}>5</button>
                </div>
                <div className={"btn-group"} role={"group"} aria-label={"Third group"}>
                  <button className={"btn btn-outline-secondary"} type={"button"}>6</button>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Toolbar example -->\n<div class=\"btn-toolbar\" role=\"toolbar\" aria-label=\"Settings toolbar\">\n  <div class=\"btn-group me-2\" role=\"group\" aria-label=\"Settings group\">\n    <button class=\"btn btn-dark btn-icon\" type=\"button\" aria-label=\"Undo\">\n      <i class=\"bx bx-undo\"></i>\n    </button>\n    <button class=\"btn btn-secondary btn-icon\" type=\"button\" aria-label=\"Font\">\n      <i class=\"bx bx-font-family\"></i>\n    </button>\n    <button class=\"btn btn-secondary btn-icon\" type=\"button\" aria-label=\"Share\">\n      <i class=\"bx bx-share-alt\"></i>\n    </button>\n    <button class=\"btn btn-secondary btn-icon\" type=\"button\" aria-label=\"Expand\">\n      <i class=\"bx bx-fullscreen\"></i>\n    </button>\n  </div>\n  <div class=\"btn-group me-2\" role=\"group\" aria-label=\"Apply settings\">\n    <button class=\"btn btn-success\" type=\"button\">\n      <i class=\"bx bx-check fs-5 lh-1 me-2\"></i>\n      Apply\n    </button>\n  </div>\n  <div class=\"btn-group\" role=\"group\" aria-label=\"Delete settings\">\n    <button class=\"btn btn-outline-danger btn-icon\" type=\"button\" aria-label=\"Delete\">\n      <i class=\"bx bx-trash\"></i>\n    </button>\n  </div>\n</div>\n  \n<!-- Pagination example -->\n<div class=\"btn-toolbar\" role=\"toolbar\" aria-label=\"Pagination\">\n  <div class=\"btn-group me-2 mb-2\" role=\"group\" aria-label=\"First group\">\n    <button type=\"button\" class=\"btn btn-outline-secondary\">1</button>\n    <button type=\"button\" class=\"btn btn-outline-secondary\">2</button>\n    <button type=\"button\" class=\"btn btn-outline-secondary\">3</button>\n  </div>\n  <div class=\"btn-group me-2 mb-2\" role=\"group\" aria-label=\"Second group\">\n    <button type=\"button\" class=\"btn btn-outline-secondary\">4</button>\n    <button type=\"button\" class=\"btn btn-outline-secondary\">5</button>\n  </div>\n  <div class=\"btn-group mb-2\" role=\"group\" aria-label=\"Third group\">\n    <button type=\"button\" class=\"btn btn-outline-secondary\">6</button>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Nested dropdown */}
        <section id={"btn-group-dropdown"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Nested dropdown</h2>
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
              <div className={"row"}>
                <div className={"col-xxl-5 col-sm-6 mb-3"}>
                  <div className={"btn-group"} role={"group"} aria-label={"Button group with nested dropdown"}>
                    <button className={"btn btn-primary"} type={"button"}>1</button>
                    <button className={"btn btn-primary"} type={"button"}>2</button>
                    <div className={"btn-group"} role={"group"}>
                      <button className={"btn btn-primary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>Dropdown</button>
                      <div className={"dropdown-menu my-1"}>
                        <a className={"dropdown-item"} href={"#"}>Dropdown link</a>
                        <a className={"dropdown-item"} href={"#"}>Dropdown link</a>
                        <a className={"dropdown-item"} href={"#"}>Dropdown link</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6 mb-3"}>
                  <div className={"btn-group"} role={"group"} aria-label={"Button group with nested dropdown"}>
                    <button className={"btn btn-outline-primary"} type={"button"}>1</button>
                    <button className={"btn btn-outline-primary"} type={"button"}>2</button>
                    <div className={"btn-group"} role={"group"}>
                      <button className={"btn btn-outline-primary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"} aria-haspopup={"true"} aria-expanded={"false"}>Dropdown</button>
                      <div className={"dropdown-menu my-1"}>
                        <a className={"dropdown-item"} href={"#"}>Dropdown link</a>
                        <a className={"dropdown-item"} href={"#"}>Dropdown link</a>
                        <a className={"dropdown-item"} href={"#"}>Dropdown link</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Button group with nested dropdown -->\n<div class=\"btn-group\" role=\"group\" aria-label=\"Button group with nested dropdown\">\n  <button type=\"button\" class=\"btn btn-primary\">1</button>\n  <button type=\"button\" class=\"btn btn-primary\">2</button>\n  <div class=\"btn-group\" role=\"group\">\n    <button type=\"button\" class=\"btn btn-primary dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n      Dropdown\n    </button>\n    <div class=\"dropdown-menu my-1\">\n      <a href=\"#\" class=\"dropdown-item\">Dropdown link</a>\n      <a href=\"#\" class=\"dropdown-item\">Dropdown link</a>\n      <a href=\"#\" class=\"dropdown-item\">Dropdown link</a>\n    </div>\n  </div>\n</div>\n\n<!-- Button group with nested dropdown -->\n<div class=\"btn-group\" role=\"group\" aria-label=\"Button group with nested dropdown\">\n  <button type=\"button\" class=\"btn btn-outline-primary\">1</button>\n  <button type=\"button\" class=\"btn btn-outline-primary\">2</button>\n  <div class=\"btn-group\" role=\"group\">\n    <button type=\"button\" class=\"btn btn-outline-primary dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n      Dropdown\n    </button>\n    <div class=\"dropdown-menu my-1\">\n      <a href=\"#\" class=\"dropdown-item\">Dropdown link</a>\n      <a href=\"#\" class=\"dropdown-item\">Dropdown link</a>\n      <a href=\"#\" class=\"dropdown-item\">Dropdown link</a>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Sizing */}
        <section id={"btn-group-sizing"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Sizing</h2>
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
              <div className={"row"}>
                <div className={"col-xxl-5 col-md-6"}>
                  <div className={"btn-group btn-group-lg mb-3"} role={"group"} aria-label={"Large group"}>
                    <button className={"btn btn-primary"} type={"button"}>Left</button>
                    <button className={"btn btn-primary"} type={"button"}>Middle</button>
                    <button className={"btn btn-primary"} type={"button"}>Right</button>
                  </div><br />
                  <div className={"btn-group mb-3"} role={"group"} aria-label={"Normal group"}>
                    <button className={"btn btn-primary"} type={"button"}>Left</button>
                    <button className={"btn btn-primary"} type={"button"}>Middle</button>
                    <button className={"btn btn-primary"} type={"button"}>Right</button>
                  </div><br />
                  <div className={"btn-group btn-group-sm mb-3 mb-md-0"} role={"group"} aria-label={"Small group"}>
                    <button className={"btn btn-primary"} type={"button"}>Left</button>
                    <button className={"btn btn-primary"} type={"button"}>Middle</button>
                    <button className={"btn btn-primary"} type={"button"}>Right</button>
                  </div>
                </div>
                <div className={"col-md-6"}>
                  <div className={"btn-group btn-group-lg mb-3"} role={"group"} aria-label={"Large group"}>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Left</button>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Middle</button>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Right</button>
                  </div><br />
                  <div className={"btn-group mb-3"} role={"group"} aria-label={"Normal group"}>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Left</button>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Middle</button>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Right</button>
                  </div><br />
                  <div className={"btn-group btn-group-sm"} role={"group"} aria-label={"Small group"}>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Left</button>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Middle</button>
                    <button className={"btn btn-outline-secondary"} type={"button"}>Right</button>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Large button group -->\n<div class=\"btn-group btn-group-lg\" role=\"group\" aria-label=\"Large group\">...</div>\n\n<!-- Normal button group -->\n<div class=\"btn-group\" role=\"group\" aria-label=\"Normal group\">...</div>\n\n<!-- Small button group -->\n<div class=\"btn-group btn-group-sm\" role=\"group\" aria-label=\"Small group\">...</div>"}</code></pre>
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
          <a href={"#btn-group-basic"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Basic example</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#btn-group-toolbar"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Button toolbar</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#btn-group-dropdown"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Nested dropdown</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#btn-group-sizing"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Sizing</a>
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
