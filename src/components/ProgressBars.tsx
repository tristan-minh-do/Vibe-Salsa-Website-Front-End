import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/progress-bars.html. Original HTML was not modified. */
export default function ProgressBars(): JSX.Element {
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
                <a href={"progress-bars.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Progress bars</a>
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
            <h1 className={"pb-1"}>Progress bars</h1>
            <p className={"text-muted fs-lg mb-2"}>Custom progress bars featuring support for stacked bars, animated backgrounds, and text labels.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/progress/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Color variations (thick) */}
        <section id={"progress-colors-thick"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Color variations (thick)</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt fs-sm"} role={"tablist"}>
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
              <div className={"progress mb-3"}>
                <div className={"progress-bar bg-gradient"} role={"progressbar"} style={{ "width": "45%" }} aria-valuenow={45} aria-valuemin={0} aria-valuemax={100}>45%</div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar bg-success bg-gradient"} role={"progressbar"} style={{ "width": "55%" }} aria-valuenow={55} aria-valuemin={0} aria-valuemax={100}>55%</div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar bg-danger bg-gradient"} role={"progressbar"} style={{ "width": "40%" }} aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}>40%</div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar bg-warning bg-gradient"} role={"progressbar"} style={{ "width": "70%" }} aria-valuenow={70} aria-valuemin={0} aria-valuemax={100}>70%</div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar bg-info bg-gradient"} role={"progressbar"} style={{ "width": "60%" }} aria-valuenow={60} aria-valuemin={0} aria-valuemax={100}>60%</div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar bg-dark bg-gradient"} role={"progressbar"} style={{ "width": "33%" }} aria-valuenow={33} aria-valuemin={0} aria-valuemax={100}>33%</div>
              </div>
              <div className={"progress"}>
                <div className={"progress-bar bg-gradient-primary"} role={"progressbar"} style={{ "width": "78%" }} aria-valuenow={33} aria-valuemin={0} aria-valuemax={100}>78%</div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary progress bar (default) -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar bg-gradient\" role=\"progressbar\" style=\"width: 45%\" aria-valuenow=\"45\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n    45%\n  </div>\n</div>\n\n<!-- Success progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar bg-success bg-gradient\" role=\"progressbar\" style=\"width: 55%\" aria-valuenow=\"55\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n    55%\n  </div>\n</div>\n\n<!-- Danger progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar bg-danger bg-gradient\" role=\"progressbar\" style=\"width: 40%\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n    40%\n  </div>\n</div>\n\n<!-- Warning progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar bg-warning bg-gradient\" role=\"progressbar\" style=\"width: 70%\" aria-valuenow=\"70\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n    70%\n  </div>\n</div>\n\n<!-- Info progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar bg-info bg-gradient\" role=\"progressbar\" style=\"width: 60%\" aria-valuenow=\"60\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n    60%\n  </div>\n</div>\n\n<!-- Dark progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar bg-dark bg-gradient\" role=\"progressbar\" style=\"width: 33%\" aria-valuenow=\"33\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n    33%\n  </div>\n</div>\n\n<!-- Gradient progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar bg-gradient-primary\" role=\"progressbar\" style=\"width: 78%\" aria-valuenow=\"60\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n    78%\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Color variations (thin) */}
        <section id={"progress-colors-thin"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Color variations (thin)</h2>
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
              <div className={"fs-sm mb-2"}>Primary - 45%</div>
              <div className={"progress mb-3"} style={{ "height": "4px" }}>
                <div className={"progress-bar"} role={"progressbar"} style={{ "width": "45%" }} aria-valuenow={45} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"fs-sm mb-2"}>Success - 55%</div>
              <div className={"progress mb-3"} style={{ "height": "4px" }}>
                <div className={"progress-bar bg-success"} role={"progressbar"} style={{ "width": "55%" }} aria-valuenow={55} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"fs-sm mb-2"}>Danger - 40%</div>
              <div className={"progress mb-3"} style={{ "height": "4px" }}>
                <div className={"progress-bar bg-danger"} role={"progressbar"} style={{ "width": "40%" }} aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"fs-sm mb-2"}>Warning - 70%</div>
              <div className={"progress mb-3"} style={{ "height": "4px" }}>
                <div className={"progress-bar bg-warning"} role={"progressbar"} style={{ "width": "70%" }} aria-valuenow={70} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"fs-sm mb-2"}>Info - 60%</div>
              <div className={"progress mb-3"} style={{ "height": "4px" }}>
                <div className={"progress-bar bg-info"} role={"progressbar"} style={{ "width": "60%" }} aria-valuenow={60} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"fs-sm mb-2"}>Dark - 33%</div>
              <div className={"progress mb-3"} style={{ "height": "4px" }}>
                <div className={"progress-bar bg-dark"} role={"progressbar"} style={{ "width": "33%" }} aria-valuenow={33} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"fs-sm mb-2"}>Gradient - 78%</div>
              <div className={"progress"} style={{ "height": "4px" }}>
                <div className={"progress-bar bg-gradient-primary"} role={"progressbar"} style={{ "width": "78%" }} aria-valuenow={33} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary progress bar (default) -->\n<div class=\"fs-sm mb-2\">Primary - 45%</div>\n<div class=\"progress mb-3\" style=\"height: 4px;\">\n  <div class=\"progress-bar\" role=\"progressbar\" style=\"width: 45%\" aria-valuenow=\"45\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Success progress bar -->\n<div class=\"fs-sm mb-2\">Success - 55%</div>\n<div class=\"progress mb-3\" style=\"height: 4px;\">\n  <div class=\"progress-bar bg-success\" role=\"progressbar\" style=\"width: 55%\" aria-valuenow=\"55\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Danger progress bar -->\n<div class=\"fs-sm mb-2\">Danger - 40%</div>\n<div class=\"progress mb-3\" style=\"height: 4px;\">\n  <div class=\"progress-bar bg-danger\" role=\"progressbar\" style=\"width: 40%\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Warning progress bar -->\n<div class=\"fs-sm mb-2\">Warning - 70%</div>\n<div class=\"progress mb-3\" style=\"height: 4px;\">\n  <div class=\"progress-bar bg-warning\" role=\"progressbar\" style=\"width: 70%\" aria-valuenow=\"70\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Info progress bar -->\n<div class=\"fs-sm mb-2\">Info - 60%</div>\n<div class=\"progress mb-3\" style=\"height: 4px;\">\n  <div class=\"progress-bar bg-info\" role=\"progressbar\" style=\"width: 60%\" aria-valuenow=\"60\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Dark progress bar -->\n<div class=\"fs-sm mb-2\">Dark - 33%</div>\n<div class=\"progress mb-3\" style=\"height: 4px;\">\n  <div class=\"progress-bar bg-dark\" role=\"progressbar\" style=\"width: 33%\" aria-valuenow=\"33\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Gradient progress bar -->\n<div class=\"fs-sm mb-2\">Gradient - 78%</div>\n<div class=\"progress mb-3\" style=\"height: 4px;\">\n  <div class=\"progress-bar bg-gradient\" role=\"progressbar\" style=\"width: 78%\" aria-valuenow=\"33\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Multiple bars */}
        <section id={"progress-multiple"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Multiple bars</h2>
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
              <div className={"progress mb-3"}>
                <div className={"progress-bar bg-info bg-gradient"} role={"progressbar"} style={{ "width": "15%" }} aria-valuenow={15} aria-valuemin={0} aria-valuemax={100}></div>
                <div className={"progress-bar bg-danger bg-gradient"} role={"progressbar"} style={{ "width": "10%" }} aria-valuenow={10} aria-valuemin={0} aria-valuemax={100}></div>
                <div className={"progress-bar bg-success bg-gradient"} role={"progressbar"} style={{ "width": "20%" }} aria-valuenow={20} aria-valuemin={0} aria-valuemax={100}></div>
                <div className={"progress-bar bg-warning bg-gradient"} role={"progressbar"} style={{ "width": "25%" }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"progress"} style={{ "height": "4px" }}>
                <div className={"progress-bar bg-warning"} role={"progressbar"} style={{ "width": "20%" }} aria-valuenow={20} aria-valuemin={0} aria-valuemax={100}></div>
                <div className={"progress-bar bg-info"} role={"progressbar"} style={{ "width": "25%" }} aria-valuenow={25} aria-valuemin={0} aria-valuemax={100}></div>
                <div className={"progress-bar bg-danger"} role={"progressbar"} style={{ "width": "10%" }} aria-valuenow={10} aria-valuemin={0} aria-valuemax={100}></div>
                <div className={"progress-bar bg-success"} role={"progressbar"} style={{ "width": "15%" }} aria-valuenow={15} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Thick bars -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar bg-info bg-gradient\" role=\"progressbar\" style=\"width: 15%\" aria-valuenow=\"15\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n  <div class=\"progress-bar bg-danger bg-gradient\" role=\"progressbar\" style=\"width: 10%\" aria-valuenow=\"10\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n  <div class=\"progress-bar bg-success bg-gradient\" role=\"progressbar\" style=\"width: 20%\" aria-valuenow=\"20\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n  <div class=\"progress-bar bg-warning bg-gradient\" role=\"progressbar\" style=\"width: 25%\" aria-valuenow=\"25\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Thin bars -->\n<div class=\"progress mb-3\" style=\"height: 2px;\">\n  <div class=\"progress-bar bg-warning\" role=\"progressbar\" style=\"width: 20%\" aria-valuenow=\"20\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n  <div class=\"progress-bar bg-info\" role=\"progressbar\" style=\"width: 25%\" aria-valuenow=\"25\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n  <div class=\"progress-bar bg-danger\" role=\"progressbar\" style=\"width: 10%\" aria-valuenow=\"10\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n  <div class=\"progress-bar bg-success\" role=\"progressbar\" style=\"width: 15%\" aria-valuenow=\"15\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Animated striped bars */}
        <section id={"progress-animated"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Animated striped bars</h2>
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
              <div className={"progress mb-3"}>
                <div className={"progress-bar progress-bar-striped progress-bar-animated"} role={"progressbar"} style={{ "width": "45%" }} aria-valuenow={45} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar progress-bar-striped progress-bar-animated bg-success"} role={"progressbar"} style={{ "width": "55%" }} aria-valuenow={55} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar progress-bar-striped progress-bar-animated bg-danger"} role={"progressbar"} style={{ "width": "40%" }} aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar progress-bar-striped progress-bar-animated bg-warning"} role={"progressbar"} style={{ "width": "70%" }} aria-valuenow={70} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"progress mb-3"}>
                <div className={"progress-bar progress-bar-striped progress-bar-animated bg-info"} role={"progressbar"} style={{ "width": "60%" }} aria-valuenow={60} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              <div className={"progress"}>
                <div className={"progress-bar progress-bar-striped progress-bar-animated bg-dark"} role={"progressbar"} style={{ "width": "33%" }} aria-valuenow={33} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Striped primary progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar progress-bar-striped progress-bar-animated\" role=\"progressbar\" style=\"width: 45%\" aria-valuenow=\"45\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Striped success progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar progress-bar-striped progress-bar-animated bg-success\" role=\"progressbar\" style=\"width: 55%\" aria-valuenow=\"55\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Striped danger progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar progress-bar-striped progress-bar-animated bg-danger\" role=\"progressbar\" style=\"width: 40%\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Striped warning progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar progress-bar-striped progress-bar-animated bg-warning\" role=\"progressbar\" style=\"width: 70%\" aria-valuenow=\"70\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Striped info progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar progress-bar-striped progress-bar-animated bg-info\" role=\"progressbar\" style=\"width: 60%\" aria-valuenow=\"60\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>\n\n<!-- Striped dark progress bar -->\n<div class=\"progress mb-3\">\n  <div class=\"progress-bar progress-bar-striped progress-bar-animated bg-dark\" role=\"progressbar\" style=\"width: 33%\" aria-valuenow=\"33\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Use case: Rating breakdown */}
        <section id={"progress-rating"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Use case: Rating breakdown</h2>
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
              <div className={"d-flex align-items-center mb-2"}>
                <div className={"text-nowrap me-3"}>
                  <span className={"d-inline-block align-middle"}>5</span>
                  <i className={"bx bx-star opacity-70 align-middle ms-1"}></i>
                </div>
                <div className={"w-100"}>
                  <div className={"progress"} style={{ "height": "4px" }}>
                    <div className={"progress-bar bg-success"} role={"progressbar"} style={{ "width": "60%" }} aria-valuenow={60} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <span className={"ms-3"}>43</span>
              </div>
              <div className={"d-flex align-items-center mb-2"}>
                <div className={"text-nowrap me-3"}>
                  <span className={"d-inline-block align-middle"}>4</span>
                  <i className={"bx bx-star opacity-70 align-middle ms-1"}></i>
                </div>
                <div className={"w-100"}>
                  <div className={"progress"} style={{ "height": "4px" }}>
                    <div className={"progress-bar"} role={"progressbar"} style={{ "width": "27%", "backgroundColor": "#a7e453" }} aria-valuenow={27} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <span className={"ms-3"}>16</span>
              </div>
              <div className={"d-flex align-items-center mb-2"}>
                <div className={"text-nowrap me-3"}>
                  <span className={"d-inline-block align-middle"}>3</span>
                  <i className={"bx bx-star opacity-70 align-middle ms-1"}></i>
                </div>
                <div className={"w-100"}>
                  <div className={"progress"} style={{ "height": "4px" }}>
                    <div className={"progress-bar bg-warning"} role={"progressbar"} style={{ "width": "17%" }} aria-valuenow={17} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <span className={"ms-3"}>9</span>
              </div>
              <div className={"d-flex align-items-center mb-2"}>
                <div className={"text-nowrap me-3"}>
                  <span className={"d-inline-block align-middle"}>2</span>
                  <i className={"bx bx-star opacity-70 align-middle ms-1"}></i>
                </div>
                <div className={"w-100"}>
                  <div className={"progress"} style={{ "height": "4px" }}>
                    <div className={"progress-bar"} role={"progressbar"} style={{ "width": "9%", "backgroundColor": "#fa8027" }} aria-valuenow={9} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <span className={"ms-3"}>4</span>
              </div>
              <div className={"d-flex align-items-center"}>
                <div className={"text-nowrap me-3"}>
                  <span className={"d-inline-block align-middle"}>1</span>
                  <i className={"bx bx-star opacity-70 align-middle ms-1"}></i>
                </div>
                <div className={"w-100"}>
                  <div className={"progress"} style={{ "height": "4px" }}>
                    <div className={"progress-bar bg-danger"} role={"progressbar"} style={{ "width": "4%" }} aria-valuenow={4} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
                <span className={"ms-3"}>2</span>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Progress bars use case: Rating breakdown -->\n\n<!-- 5 stars -->\n<div class=\"d-flex align-items-center mb-2\">\n  <div class=\"text-nowrap me-3\">\n    <span class=\"d-inline-block align-middle\">5</span>\n    <i class=\"bx bx-star opacity-70 align-middle ms-1\"></i>\n  </div>\n  <div class=\"w-100\">\n    <div class=\"progress\" style=\"height: 4px;\">\n      <div class=\"progress-bar bg-success\" role=\"progressbar\" style=\"width: 60%;\" aria-valuenow=\"60\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n    </div>\n  </div>\n  <span class=\"ms-3\">43</span>\n</div>\n\n<!-- 4 stars -->\n<div class=\"d-flex align-items-center mb-2\">\n  <div class=\"text-nowrap me-3\">\n    <span class=\"d-inline-block align-middle\">4</span>\n    <i class=\"bx bx-star opacity-70 align-middle ms-1\"></i>\n  </div>\n  <div class=\"w-100\">\n    <div class=\"progress\" style=\"height: 4px;\">\n      <div class=\"progress-bar\" role=\"progressbar\" style=\"width: 27%; background-color: #a7e453;\" aria-valuenow=\"27\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n    </div>\n  </div>\n  <span class=\"ms-3\">16</span>\n</div>\n\n<!-- 3 stars -->\n<div class=\"d-flex align-items-center mb-2\">\n  <div class=\"text-nowrap me-3\">\n    <span class=\"d-inline-block align-middle\">3</span>\n    <i class=\"bx bx-star opacity-70 align-middle ms-1\"></i>\n  </div>\n  <div class=\"w-100\">\n    <div class=\"progress\" style=\"height: 4px;\">\n      <div class=\"progress-bar bg-warning\" role=\"progressbar\" style=\"width: 17%;\" aria-valuenow=\"17\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n    </div>\n  </div>\n  <span class=\"ms-3\">9</span>\n</div>\n\n<!-- 2 stars -->\n<div class=\"d-flex align-items-center mb-2\">\n  <div class=\"text-nowrap me-3\">\n    <span class=\"d-inline-block align-middle\">2</span>\n    <i class=\"bx bx-star opacity-70 align-middle ms-1\"></i>\n  </div>\n  <div class=\"w-100\">\n    <div class=\"progress\" style=\"height: 4px;\">\n      <div class=\"progress-bar\" role=\"progressbar\" style=\"width: 9%; background-color: #fa8027;\" aria-valuenow=\"9\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n    </div>\n  </div>\n  <span class=\"ms-3\">4</span>\n</div>\n\n<!-- 1 star -->\n<div class=\"d-flex align-items-center\">\n  <div class=\"text-nowrap me-3\">\n    <span class=\"d-inline-block align-middle\">1</span>\n    <i class=\"bx bx-star opacity-70 align-middle ms-1\"></i>\n  </div>\n  <div class=\"w-100\">\n    <div class=\"progress\" style=\"height: 4px;\">\n      <div class=\"progress-bar bg-danger\" role=\"progressbar\" style=\"width: 4%;\" aria-valuenow=\"4\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n    </div>\n  </div>\n  <span class=\"ms-3\">2</span>\n</div>\n"}</code></pre>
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
          <a href={"#progress-colors-thick"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Color variations (thick)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#progress-colors-thin"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Color variations (thin)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#progress-multiple"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Multiple bar</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#progress-animated"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Animated striped bars</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#progress-rating"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Use case: Rating breakdown</a>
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
