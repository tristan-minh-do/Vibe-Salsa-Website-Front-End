import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/list-group.html. Original HTML was not modified. */
export default function ListGroup(): JSX.Element {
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
                <a href={"list-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>List group</a>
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
            <h1 className={"pb-1"}>List group</h1>
            <p className={"text-muted fs-lg mb-2"}>Flexible component for displaying a series of content.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/list-group/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Basic example */}
        <section id={"lg-basic"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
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
              <ul className={"list-group"} style={{ "maxWidth": "25rem" }}>
                <li className={"list-group-item active"}>Active item here</li>
                <li className={"list-group-item"}>Dapibus ac facilisis in</li>
                <li className={"list-group-item disabled"} aria-disabled={"true"}>Disabled item here</li>
                <li className={"list-group-item"}>Porta ac consectetur ac</li>
                <li className={"list-group-item"}>Vestibulum at eros</li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Basic list group -->\n<ul class=\"list-group\">\n  <li class=\"list-group-item active\">Active item here</li>\n  <li class=\"list-group-item\">Dapibus ac facilisis in</li>\n  <li class=\"list-group-item disabled\" aria-disabled=\"true\">Disabled item here</li>\n  <li class=\"list-group-item\">Porta ac consectetur ac</li>\n  <li class=\"list-group-item\">Vestibulum at eros</li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Links or buttons */}
        <section id={"lg-links"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Links or buttons</h2>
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
              <div className={"list-group"} style={{ "maxWidth": "25rem" }}>
                <a className={"list-group-item list-group-item-action"} href={"#"}>Dapibus ac facilisis in</a>
                <a className={"list-group-item list-group-item-action active"} href={"#"}>Active item here</a>
                <a className={"list-group-item list-group-item-action"} href={"#"}>Porta ac consectetur ac</a>
                <a className={"list-group-item list-group-item-action disabled"} href={"#"} tabIndex={-1} aria-disabled={"true"}>Disabled item here</a>
                <a className={"list-group-item list-group-item-action"} href={"#"}>Vestibulum at eros</a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Actionable list group -->\n<div class=\"list-group\">\n  <a href=\"#\" class=\"list-group-item list-group-item-action\">Dapibus ac facilisis in</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action active\">Active item here</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action\">Porta ac consectetur ac</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled item here</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action\">Vestibulum at eros</a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Flush */}
        <section id={"lg-flush"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Flush</h2>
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
              <div className={"d-md-flex"}>
                <ul className={"list-group list-group-flush w-100 mb-3 mb-md-0 me-md-5"} style={{ "maxWidth": "25rem" }}>
                  <li className={"list-group-item"}>Cras justo odio</li>
                  <li className={"list-group-item"}>Dapibus ac facilisis in</li>
                  <li className={"list-group-item"}>Morbi leo risus</li>
                  <li className={"list-group-item"}>Porta ac consectetur ac</li>
                  <li className={"list-group-item"}>Vestibulum at eros</li>
                </ul>
                <div className={"list-group list-group-flush w-100"} style={{ "maxWidth": "25rem" }}>
                  <a className={"list-group-item list-group-item-action"} href={"#"}>Dapibus ac facilisis in</a>
                  <a className={"list-group-item list-group-item-action active"} href={"#"}>Active item here</a>
                  <a className={"list-group-item list-group-item-action"} href={"#"}>Porta ac consectetur ac</a>
                  <a className={"list-group-item list-group-item-action disabled"} href={"#"} tabIndex={-1} aria-disabled={"true"}>Disabled item here</a>
                  <a className={"list-group-item list-group-item-action"} href={"#"}>Vestibulum at eros</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Flush list group -->\n<ul class=\"list-group list-group-flush\">\n  <li class=\"list-group-item\">Cras justo odio</li>\n  <li class=\"list-group-item\">Dapibus ac facilisis in</li>\n  <li class=\"list-group-item\">Morbi leo risus</li>\n  <li class=\"list-group-item\">Porta ac consectetur ac</li>\n  <li class=\"list-group-item\">Vestibulum at eros</li>\n</ul>\n\n<!-- Flush actionable list group -->\n<div class=\"list-group\">\n  <a href=\"#\" class=\"list-group-item list-group-item-action\">Dapibus ac facilisis in</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action active\">Active item here</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action\">Porta ac consectetur ac</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled item here</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action\">Vestibulum at eros</a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* With icons & badges */}
        <section id={"lg-icons"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>With icons & badges</h2>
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
              <ul className={"list-group"} style={{ "maxWidth": "25rem" }}>
                <li className={"list-group-item d-flex align-items-center"}>
                  <i className={"bx bx-message fs-lg opacity-70 me-2"}></i>
                  Messages
                  <span className={"badge rounded-pill bg-success ms-auto"}>14</span>
                </li>
                <li className={"list-group-item d-flex align-items-center"}>
                  <i className={"bx bx-cart fs-lg opacity-70 me-2"}></i>
                  Orders
                  <span className={"badge rounded-pill bg-warning ms-auto"}>2</span></li>
                <li className={"list-group-item d-flex align-items-center"}>
                  <i className={"bx bx-heart fs-lg opacity-70 mt-n1 me-2"}></i>
                  Favorites
                  <span className={"badge rounded-pill bg-danger ms-auto"}>6</span>
                </li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- List group with icons and badges -->\n<ul class=\"list-group\">\n  <li class=\"list-group-item d-flex align-items-center\">\n    <i class=\"bx bx-message fs-lg opacity-70 me-2\"></i>\n    Messages\n    <span class=\"badge rounded-pill bg-success ms-auto\">14</span>\n  </li>\n  <li class=\"list-group-item d-flex align-items-center\">\n    <i class=\"bx bx-cart fs-lg opacity-70 me-2\"></i>\n    Orders\n    <span class=\"badge rounded-pill bg-warning ms-auto\">2</span></li>\n  <li class=\"list-group-item d-flex align-items-center\">\n    <i class=\"bx bx-heart fs-lg opacity-70 mt-n1 me-2\"></i>\n    Favorites\n    <span class=\"badge rounded-pill bg-danger ms-auto\">6</span>\n  </li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Numbered list group */}
        <section id={"lg-numbered"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Numbered list group</h2>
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
              <ol className={"list-group list-group-numbered"} style={{ "maxWidth": "25rem" }}>
                <li className={"list-group-item"}>Cras justo odio</li>
                <li className={"list-group-item"}>Dapibus ac facilisis in</li>
                <li className={"list-group-item"}>Morbi leo risus</li>
              </ol>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Numbered list group -->\n<ol class=\"list-group list-group-numbered\">\n  <li class=\"list-group-item\">Cras justo odio</li>\n  <li class=\"list-group-item\">Dapibus ac facilisis in</li>\n  <li class=\"list-group-item\">Morbi leo risus</li>\n</ol>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Horizontal list group */}
        <section id={"lg-horizontal"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Horizontal list group</h2>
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
              <ul className={"list-group list-group-horizontal-sm mb-4"}>
                <li className={"list-group-item"}>Cras justo odio</li>
                <li className={"list-group-item"}>Dapibus ac facilisis in</li>
                <li className={"list-group-item"}>Morbi leo risus</li>
              </ul>
              <ul className={"list-group list-group-horizontal-sm"} style={{ "maxWidth": "50rem" }}>
                <li className={"list-group-item flex-fill text-center"}>Cras justo odio</li>
                <li className={"list-group-item flex-fill text-center"}>Dapibus ac facilisis in</li>
                <li className={"list-group-item flex-fill text-center"}>Morbi leo risus</li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Horizontal list group (starting sm screen) -->\n<ul class=\"list-group list-group-horizontal-sm\">\n  <li class=\"list-group-item\">Cras justo odio</li>\n  <li class=\"list-group-item\">Dapibus ac facilisis in</li>\n  <li class=\"list-group-item\">Morbi leo risus</li>\n</ul>\n\n<!-- Justified horizontal list group (starting sm screen) -->\n<ul class=\"list-group list-group-horizontal-sm\">\n  <li class=\"list-group-item flex-fill text-center\">Cras justo odio</li>\n  <li class=\"list-group-item flex-fill text-center\">Dapibus ac facilisis in</li>\n  <li class=\"list-group-item flex-fill text-center\">Morbi leo risus</li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Actionable horizontal list group */}
        <section id={"lg-horizontal-links"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Actionable horizontal list group</h2>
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
              <div className={"list-group list-group-horizontal-sm"} style={{ "maxWidth": "50rem" }}>
                <a className={"list-group-item list-group-item-action active text-center"} href={"#"}>Active item here</a>
                <a className={"list-group-item list-group-item-action text-center"} href={"#"}>Dapibus ac facilisis in</a>
                <a className={"list-group-item list-group-item-action text-center"} href={"#"}>Morbi leo risus</a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html7"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Actionable horizontal list group (starting sm screen) -->\n<div class=\"list-group list-group-horizontal-sm\">\n  <a href=\"#\" class=\"list-group-item list-group-item-action active text-center\">Active item here</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action text-center\">Dapibus ac facilisis in</a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action text-center\">Morbi leo risus</a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Custom content */}
        <section id={"lg-custom-content"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Custom content</h2>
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
              <div className={"list-group"} style={{ "maxWidth": "30rem" }}>
                <a className={"list-group-item list-group-item-action flex-column align-items-start active py-3"} href={"#"}>
                  <div className={"d-flex flex-wrap w-100 justify-content-between"}>
                    <h6 className={"text-white"}>List group item heading</h6>
                    <small className={"text-white opacity-50 mb-2"}>3 days ago</small>
                  </div>
                  <p className={"fs-sm fw-normal text-white opacity-70"}>Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit. Excepteur sint occaecat cupidatat. Excepteur sint occaecat cupidatat.</p>
                  <small className={"text-white opacity-50"}>Donec id elit non mi porta.</small>
                </a>
                <a className={"list-group-item list-group-item-action flex-column align-items-start py-3"} href={"#"}>
                  <div className={"d-flex flex-wrap w-100 justify-content-between"}>
                    <h6>List group item heading</h6>
                    <small className={"text-muted mb-2"}>3 days ago</small>
                  </div>
                  <p className={"fs-sm fw-normal text-body"}>Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit. Excepteur sint occaecat cupidatat. Excepteur sint occaecat cupidatat.</p>
                  <small className={"text-muted"}>Donec id elit non mi porta.</small>
                </a>
                <a className={"list-group-item list-group-item-action flex-column align-items-start py-3"} href={"#"}>
                  <div className={"d-flex flex-wrap w-100 justify-content-between"}>
                    <h6>List group item heading</h6>
                    <small className={"text-muted mb-2"}>3 days ago</small>
                  </div>
                  <p className={"fs-sm fw-normal text-body"}>Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit. Excepteur sint occaecat cupidatat. Excepteur sint occaecat cupidatat.</p>
                  <small className={"text-muted"}>Donec id elit non mi porta.</small>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html8"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- List group with custom content -->\n<div class=\"list-group\">\n  <a href=\"#\" class=\"list-group-item list-group-item-action flex-column align-items-start py-3 active\">\n    <div class=\"d-flex flex-wrap w-100 justify-content-between\">\n      <h6 class=\"text-white\">List group item heading</h6>\n      <small class=\"text-white opacity-50 mb-2\">3 days ago</small>\n    </div>\n    <p class=\"fs-sm fw-normal text-white opacity-75\">Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit. Excepteur sint occaecat cupidatat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.</p>\n    <small class=\"text-white opacity-50\">Donec id elit non mi porta.</small>\n  </a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action flex-column align-items-start py-3\">\n    <div class=\"d-flex flex-wrap w-100 justify-content-between\">\n      <h6>List group item heading</h6>\n      <small class=\"text-muted mb-2\">3 days ago</small>\n    </div>\n    <p class=\"fs-sm fw-normal text-body\">Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit. Excepteur sint occaecat cupidatat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.</p>\n    <small class=\"text-muted\">Donec id elit non mi porta.</small>\n  </a>\n  <a href=\"#\" class=\"list-group-item list-group-item-action flex-column align-items-start py-3\">\n    <div class=\"d-flex flex-wrap w-100 justify-content-between\">\n      <h6>List group item heading</h6>\n      <small class=\"text-muted mb-2\">3 days ago</small>\n    </div>\n    <p class=\"fs-sm fw-normal text-body\">Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit. Excepteur sint occaecat cupidatat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.</p>\n    <small class=\"text-muted\">Donec id elit non mi porta.</small>\n  </a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Tabs-like behavior */}
        <section id={"lg-tabs"} className={"py-5 ps-lg-2 ps-xxl-0 mb-2"}>
          <h2 className={"h4"}>Tabs-like behavior</h2>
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
              <div className={"row"}>
                <div className={"col-xl-11"}>
                  <div className={"row"}>
                    <div className={"col-md-4"}>
                      <div className={"list-group"} role={"tablist"}>
                        <a className={"list-group-item list-group-item-action active"} href={"#list-home"} data-bs-toggle={"list"} role={"tab"} aria-controls={"list-home"} id={"list-home-list"}>Home</a>
                        <a className={"list-group-item list-group-item-action"} href={"#list-profile"} data-bs-toggle={"list"} role={"tab"} aria-controls={"list-profile"} id={"list-profile-list"}>Profile</a>
                        <a className={"list-group-item list-group-item-action"} href={"#list-messages"} data-bs-toggle={"list"} role={"tab"} aria-controls={"list-messages"} id={"list-messages-list"}>Messages</a>
                      </div>
                    </div>
                    <div className={"col-md-8 pt-4 pt-md-0"}>
                      <div className={"tab-content"}>
                        <div className={"tab-pane fade show active"} id={"list-home"} role={"tabpanel"} aria-labelledby={"list-home-list"}>Velit aute mollit ipsum ad dolor consectetur nulla officia culpa adipisicing exercitation fugiat tempor. Voluptate deserunt sit sunt nisi aliqua fugiat proident ea ut. Mollit voluptate reprehenderit occaecat nisi ad non minim tempor sunt voluptate consectetur exercitation id ut nulla. Ea et fugiat aliquip nostrud sunt incididunt consectetur culpa aliquip eiusmod dolor. Anim ad Lorem aliqua in cupidatat nisi enim eu nostrud.</div>
                        <div className={"tab-pane fade"} id={"list-profile"} role={"tabpanel"} aria-labelledby={"list-profile-list"}>Cupidatat quis ad sint excepteur laborum in esse qui. Et excepteur consectetur ex nisi eu do cillum ad laborum. Mollit et eu officia dolore sunt Lorem culpa qui commodo velit ex amet id ex. Officia anim incididunt laboris deserunt anim aute dolor incididunt veniam aute dolore do exercitation. Dolor nisi culpa ex ad irure in elit eu dolore. Ad laboris ipsum reprehenderit irure non commodo enim culpa commodo veniam.</div>
                        <div className={"tab-pane fade"} id={"list-messages"} role={"tabpanel"} aria-labelledby={"list-messages-list"}>Ut ut do pariatur aliquip aliqua aliquip exercitation do nostrud commodo reprehenderit aute ipsum voluptate. Irure Lorem et laboris nostrud amet cupidatat cupidatat anim do ut velit mollit consequat enim tempor. Consectetur est minim nostrud nostrud consectetur irure labore voluptate irure. Ipsum id Lorem sit sint voluptate est pariatur eu ad cupidatat et deserunt culpa sit eiusmod deserunt. Consectetur et fugiat anim do eiusmod aliquip nulla laborum elit adipisicing pariatur cillum.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html9"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Tabs-like behavior -->\n<div class=\"row\">\n  <div class=\"col-md-4\">\n    <div class=\"list-group\" role=\"tablist\">\n      <a href=\"#list-home\" id=\"list-home-list\" class=\"list-group-item list-group-item-action active\" data-bs-toggle=\"list\" role=\"tab\" aria-controls=\"list-home\">\n        Home\n      </a>\n      <a href=\"#list-profile\" id=\"list-profile-list\" class=\"list-group-item list-group-item-action\" data-bs-toggle=\"list\" role=\"tab\" aria-controls=\"list-profile\">\n        Profile\n      </a>\n      <a href=\"#list-messages\" id=\"list-messages-list\" class=\"list-group-item list-group-item-action\" data-bs-toggle=\"list\" role=\"tab\" aria-controls=\"list-messages\">\n        Messages\n      </a>\n    </div>\n  </div>\n  <div class=\"col-md-8 pt-4 pt-md-0\">\n    <div class=\"tab-content\">\n      <div id=\"list-home\" class=\"tab-pane fade show active\" role=\"tabpanel\" aria-labelledby=\"list-home-list\">...</div>\n      <div id=\"list-profile\" class=\"tab-pane fade\" role=\"tabpanel\" aria-labelledby=\"list-profile-list\">...</div>\n      <div id=\"list-messages\" class=\"tab-pane fade\" role=\"tabpanel\" aria-labelledby=\"list-messages-list\">...</div>\n    </div>\n  </div>\n</div>"}</code></pre>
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
          <a href={"#lg-basic"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Basic example</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#lg-links"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Links or buttons</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#lg-flush"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Flush</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#lg-icons"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>With icons & badges</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#lg-numbered"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Numbered list group</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#lg-horizontal"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Horizontal list group</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#lg-horizontal-links"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Actionable horizontal list group</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#lg-custom-content"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Custom content</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#lg-tabs"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Tabs-like behavior</a>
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
