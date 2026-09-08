import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/pills.html. Original HTML was not modified. */
export default function Pills(): JSX.Element {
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
                <a href={"pills.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Pills</a>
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
            <h1 className={"pb-1"}>Pills</h1>
            <p className={"text-muted fs-lg mb-2"}>Button-like navigation component.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/navs-tabs/#pills"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Basic example */}
        <section id={"pills-basic"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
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
              <ul className={"nav nav-pills"}>
                <li className={"nav-item"}>
                  <a className={"nav-link active"} href={"#"}>Active</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link disabled"} href={"#"}>Disabled</a>
                </li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Nav pills -->\n<ul class=\"nav nav-pills\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link active\">Active</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n  </li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Rounded pills */}
        <section id={"pills-rounded"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Rounded pills</h2>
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
              <ul className={"nav nav-pills"}>
                <li className={"nav-item"}>
                  <a className={"nav-link rounded active"} href={"#"}>Active</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link rounded"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link rounded"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link rounded disabled"} href={"#"} tabIndex={-1} aria-disabled={"true"}>Disabled</a>
                </li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Rounded nav pills -->\n<ul class=\"nav nav-pills\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link rounded active\">Active</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link rounded\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link rounded\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link rounded disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n  </li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Alignment and fill */}
        <section id={"pills-alignment"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Alignment and fill</h2>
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
              <ul className={"nav nav-pills justify-content-center mb-5"}>
                <li className={"nav-item"}>
                  <a className={"nav-link active"} href={"#"}>Active</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link disabled"} href={"#"} tabIndex={-1} aria-disabled={"true"}>Disabled</a>
                </li>
              </ul>
              <ul className={"nav nav-pills justify-content-end mb-5"}>
                <li className={"nav-item"}>
                  <a className={"nav-link active"} href={"#"}>Active</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link disabled"} href={"#"} tabIndex={-1} aria-disabled={"true"}>Disabled</a>
                </li>
              </ul>
              <ul className={"nav nav-pills nav-fill"}>
                <li className={"nav-item"}>
                  <a className={"nav-link justify-content-center active"} href={"#"}>Active</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link justify-content-center"} href={"#"}>Much longer nav link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link justify-content-center"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link justify-content-center disabled"} href={"#"} tabIndex={-1} aria-disabled={"true"}>Disabled</a>
                </li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Center aligned -->\n<ul class=\"nav nav-pills justify-content-center\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link active\">Active</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n  </li>\n</ul>\n\n<!-- Right aligned -->\n<ul class=\"nav nav-pills justify-content-end\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link active\">Active</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n  </li>\n</ul>\n\n<!-- Justified pills -->\n<ul class=\"nav nav-pills nav-justified\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link justify-content-center active\">Active</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link justify-content-center\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link justify-content-center disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n  </li>\n</ul>\n\n<!-- Fill pills -->\n<ul class=\"nav nav-pills nav-fill\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link justify-content-center active\">Active</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link justify-content-center\">Much longer nav link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link justify-content-center disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n  </li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Pills with dropdowns */}
        <section id={"pills-dropdown"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Pills with dropdowns</h2>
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
              <ul className={"nav nav-pills"}>
                <li className={"nav-item"}>
                  <a className={"nav-link active"} href={"#"}>Active</a>
                </li>
                <li className={"nav-item dropdown"}>
                  <a className={"nav-link dropdown-toggle"} href={"#"} data-bs-toggle={"dropdown"} role={"button"} aria-haspopup={"true"} aria-expanded={"false"}>Dropdown</a>
                  <div className={"dropdown-menu"}>
                    <a className={"dropdown-item"} href={"#"}>Action</a>
                    <a className={"dropdown-item"} href={"#"}>Another action</a>
                    <a className={"dropdown-item"} href={"#"}>Something else here</a>
                    <hr className={"dropdown-divider"} />
                    <a className={"dropdown-item"} href={"#"}>Separated link</a>
                  </div>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link disabled"} href={"#"} tabIndex={-1} aria-disabled={"true"}>Disabled</a>
                </li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Pills with dropdowns -->\n<ul class=\"nav nav-pills\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link active\">Active</a>\n  </li>\n  <li class=\"nav-item dropdown\">\n    <a href=\"#\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" role=\"button\" aria-haspopup=\"true\" aria-expanded=\"false\">Dropdown</a>\n    <div class=\"dropdown-menu\">\n      <a href=\"#\" class=\"dropdown-item\">Action</a>\n      <a href=\"#\" class=\"dropdown-item\">Another action</a>\n      <a href=\"#\" class=\"dropdown-item\">Something else here</a>\n      <hr class=\"dropdown-divider\">\n      <a href=\"#\" class=\"dropdown-item\">Separated link</a>\n    </div>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n  </li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Vertical pills */}
        <section id={"pills-vertical"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Vertical pills</h2>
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
              <ul className={"nav nav-pills flex-column"} style={{ "maxWidth": "15rem" }}>
                <li className={"nav-item"}>
                  <a className={"nav-link active"} href={"#"}>Active</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#"}>Link</a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link disabled"} href={"#"}>Disabled</a>
                </li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Vertical pills -->\n<ul class=\"nav nav-pills flex-column\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link active\">Active</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\">Link</a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link disabled\" tabindex=\"-1\" aria-disabled=\"true\">Disabled</a>\n  </li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Tabs-like behavior */}
        <section id={"pills-tabs"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Tabs-like behavior</h2>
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
            <div className={"tab-pane fade show active"} id={"preview6"} role={"tabpanel"} style={{ "maxWidth": "50rem" }}>
              <ul className={"nav nav-pills mb-4"} role={"tablist"}>
                <li className={"nav-item"}>
                  <a className={"nav-link active"} href={"#home1"} id={"pills-home1"} data-bs-toggle={"pill"} role={"tab"} aria-controls={"home1"} aria-selected={"true"}>
                    <i className={"bx bx-home-alt opacity-70 me-2"}></i>
                    Home
                  </a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#profile1"} id={"pills-profile1"} data-bs-toggle={"pill"} role={"tab"} aria-controls={"profile1"} aria-selected={"false"}>
                    <i className={"bx bx-user opacity-70 me-2"}></i>
                    Profile
                  </a>
                </li>
                <li className={"nav-item"}>
                  <a className={"nav-link"} href={"#messages1"} id={"pills-messages1"} data-bs-toggle={"pill"} role={"tab"} aria-controls={"messages1"} aria-selected={"false"}>
                    <i className={"bx bx-message opacity-70 me-2"}></i>
                    Messages
                  </a>
                </li>
              </ul>
              <div className={"tab-content"}>
                <div className={"tab-pane fade show active"} id={"home1"} role={"tabpanel"} aria-labelledby={"pills-home1"}>
                  <p>Consequat occaecat ullamco amet non eiusmod nostrud dolore irure incididunt est duis anim sunt officia. Fugiat velit proident aliquip nisi incididunt nostrud exercitation proident est nisi. Irure magna elit commodo anim ex veniam culpa eiusmod id nostrud sit cupidatat in veniam ad. Eiusmod consequat eu adipisicing minim anim aliquip cupidatat culpa excepteur quis. Occaecat sit eu exercitation irure Lorem incididunt nostrud.</p>
                </div>
                <div className={"tab-pane fade"} id={"profile1"} role={"tabpanel"} aria-labelledby={"pills-profile1"}>
                  <p>Ad pariatur nostrud pariatur exercitation ipsum ipsum culpa mollit commodo mollit ex. Aute sunt incididunt amet commodo est sint nisi deserunt pariatur do. Aliquip ex eiusmod voluptate exercitation cillum id incididunt elit sunt. Qui minim sit magna Lorem id et dolore velit Lorem amet exercitation duis deserunt. Anim id labore elit adipisicing ut in id occaecat pariatur ut ullamco.</p>
                </div>
                <div className={"tab-pane fade"} id={"messages1"} role={"tabpanel"} aria-labelledby={"pills-messages1"}>
                  <p>Est quis nulla laborum officia ad nisi ex nostrud culpa Lorem excepteur aliquip dolor aliqua irure ex. Nulla ut duis ipsum nisi elit fugiat commodo sunt reprehenderit laborum veniam eu veniam. Eiusmod minim exercitation fugiat irure ex labore incididunt do fugiat commodo aliquip sit id deserunt reprehenderit aliquip nostrud. Amet ex cupidatat excepteur aute veniam incididunt mollit cupidatat esse irure officia elit do ipsum ullamco Lorem. Ullamco ut ad minim do mollit labore ipsum laboris ipsum commodo sunt tempor enim incididunt. Commodo quis sunt dolore aliquip aute tempor irure magna enim minim reprehenderit. Ullamco consectetur culpa veniam sint cillum aliqua incididunt velit ullamco sunt ullamco quis quis commodo voluptate. Mollit nulla nostrud adipisicing aliqua cupidatat aliqua pariatur mollit voluptate voluptate consequat non.</p>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Nav pills -->\n<ul class=\"nav nav-pills mb-4\" role=\"tablist\">\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link active\" id=\"pills-home1\" data-bs-toggle=\"pill\" role=\"tab\" aria-controls=\"home1\" aria-selected=\"true\">\n      <i class=\"bx bx-home-alt opacity-70 me-2\"></i>\n      Home\n    </a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\" id=\"pills-profile1\" data-bs-toggle=\"pill\" role=\"tab\" aria-controls=\"profile1\" aria-selected=\"false\">\n      <i class=\"bx bx-user opacity-70 me-2\"></i>\n      Profile\n    </a>\n  </li>\n  <li class=\"nav-item\">\n    <a href=\"#\" class=\"nav-link\" id=\"pills-messages1\" data-bs-toggle=\"pill\" role=\"tab\" aria-controls=\"messages1\" aria-selected=\"false\">\n      <i class=\"bx bx-comment opacity-70 me-2\"></i>\n      Messages\n    </a>\n  </li>\n</ul>\n\n<!-- Pills content -->\n<div class=\"tab-content\">\n  <div id=\"home1\" class=\"tab-pane fade show active\" role=\"tabpanel\" aria-labelledby=\"pills-home1\">\n    ...\n  </div>\n  <div id=\"profile1\" class=\"tab-pane fade\" role=\"tabpanel\" aria-labelledby=\"pills-profile1\">\n    ...\n  </div>\n  <div id=\"messages1\" class=\"tab-pane fade\" role=\"tabpanel\" aria-labelledby=\"pills-messages1\">\n    ...\n  </div>\n</div>"}</code></pre>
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
          <a href={"#pills-basic"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Basic example</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#pills-rounded"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Rounded pills</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#pills-alignment"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Alignment and fill</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#pills-dropdown"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Pills with dropdowns</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#pills-vertical"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Vertical pills</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#pills-tabs"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Tabs-like behavior</a>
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
