import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/input-group.html. Original HTML was not modified. */
export default function InputGroup(): JSX.Element {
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
                <a href={"input-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Input group</a>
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
            <h1 className={"pb-1"}>Input group</h1>
            <p className={"text-muted fs-lg mb-2"}>Extend form controls by adding text, buttons, etc. on either side.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/forms/input-group/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Addon position */}
        <section id={"ig-addon-position"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Addon position</h2>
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
            <div className={"tab-pane fade show active"} id={"preview1"} role={"tabpanel"} style={{ "maxWidth": "40rem" }}>
              <div className={"input-group mb-4"}>
                <span className={"input-group-text"}>
                  <i className={"bx bx-lock fs-base"}></i>
                </span>
                <input className={"form-control"} type={"password"} placeholder={"Password"} />
              </div>
              <div className={"input-group mb-4"}>
                <input className={"form-control"} type={"text"} placeholder={"Recipient's e-mail"} />
                <span className={"input-group-text"}>@example.com</span>
              </div>
              <div className={"input-group"}>
                <span className={"input-group-text"}><i className={"bx bx-dollar fs-base"}></i></span>
                <input className={"form-control"} type={"text"} placeholder={"Amount"} /><span className={"input-group-text"}>.00</span>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Addon on the left -->\n<div class=\"input-group\">\n  <span class=\"input-group-text\">\n    <i class=\"bx bx-lock fs-base\"></i>\n  </span>\n  <input type=\"password\" class=\"form-control\" placeholder=\"Password\">\n</div>\n\n<!-- Addon on the right -->\n<div class=\"input-group\">\n  <input type=\"text\" class=\"form-control\" placeholder=\"Recipient's e-mail\">\n  <span class=\"input-group-text\">@example.com</span>\n</div>\n\n<!-- Addons on both sides -->\n<div class=\"input-group\">\n  <span class=\"input-group-text\">\n    <i class=\"bx bx-dollar fs-base\"></i>\n  </span>\n  <input type=\"text\" class=\"form-control\" placeholder=\"Amount\">\n  <span class=\"input-group-text\">.00</span>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Multiple addons */}
        <section id={"ig-multiple-addons"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Multiple addons</h2>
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
            <div className={"tab-pane fade show active"} id={"preview2"} role={"tabpanel"} style={{ "maxWidth": "40rem" }}>
              <div className={"input-group mb-4"}>
                <span className={"input-group-text"}>$</span>
                <span className={"input-group-text border-end-0"}>0.00</span>
                <input className={"form-control"} type={"text"} placeholder={"Amount"} />
              </div>
              <div className={"input-group mb-4"}>
                <input className={"form-control"} type={"text"} placeholder={"Amount"} />
                <span className={"input-group-text border-start-0"}>0.00</span>
                <span className={"input-group-text border-start"}>$</span>
              </div>
              <div className={"input-group"}>
                <span className={"input-group-text"}>
                  <i className={"bx bx-user fs-base"}></i>
                </span>
                <span className={"input-group-text border-end-0"}>
                  <i className={"bx bx-credit-card-front fs-base"}></i>
                </span>
                <input className={"form-control"} type={"text"} placeholder={"Amount"} />
                <span className={"input-group-text border-start-0"}>0.00</span>
                <span className={"input-group-text"}>$</span>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Multiple addons on left side -->\n<div class=\"input-group mb-4\">\n  <span class=\"input-group-text\">$</span>\n  <span class=\"input-group-text border-end-0\">0.00</span>\n  <input type=\"text\" class=\"form-control\" placeholder=\"Amount\">\n</div>\n\n<!-- Multiple addons on right side -->\n<div class=\"input-group mb-4\">\n  <input type=\"text\" class=\"form-control\" placeholder=\"Amount\">\n  <span class=\"input-group-text border-start-0\">0.00</span>\n  <span class=\"input-group-text border-start\">$</span>\n</div>\n\n<!-- Multiple addons on both sides -->\n<div class=\"input-group mb-4\">\n  <span class=\"input-group-text\">\n    <i class=\"bx bx-user fs-base\"></i>\n  </span>\n  <span class=\"input-group-text border-end-0\">\n    <i class=\"bx bx-credit-card-front fs-base\"></i>\n  </span>\n  <input type=\"text\" class=\"form-control\" placeholder=\"Amount\">\n  <span class=\"input-group-text border-start-0\">0.00</span>\n  <span class=\"input-group-text\">$</span>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Different types */}
        <section id={"ig-addon-types"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Different types</h2>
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
            <div className={"tab-pane fade show active"} id={"preview3"} role={"tabpanel"} style={{ "maxWidth": "40rem" }}>
              <div className={"input-group mb-4"}>
                <span className={"input-group-text"}>
                  <i className={"bx bx-message fs-lg"}></i>
                </span>
                <textarea className={"form-control"} placeholder={"Type your message here..."} rows={6}></textarea>
              </div>
              <div className={"input-group mb-4"}>
                <span className={"input-group-text text-heading"}>Options</span>
                <select className={"form-select"}>
                  <option>Choose one...</option>
                  <option>One</option>
                  <option>Two</option>
                  <option>Three</option>
                  <option>Four</option>
                  <option>Five</option>
                </select>
              </div>
              <div className={"input-group mb-4"}>
                <div className={"input-group-text"}>
                  <input className={"form-check-input"} type={"checkbox"} />
                </div>
                <input className={"form-control"} type={"text"} placeholder={"Checkbox here"} />
              </div>
              <div className={"input-group"}>
                <div className={"input-group-text"}>
                  <input className={"form-check-input"} type={"radio"} name={"radio"} />
                </div>
                <input className={"form-control"} type={"text"} placeholder={"Radio button here"} />
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Icon addon -->\n<div class=\"input-group\">\n  <span class=\"input-group-text\">\n    <i class=\"bx bx-message fs-lg\"></i>\n  </span>\n  <textarea class=\"form-control\" placeholder=\"Type your message here...\" rows=\"6\"></textarea>\n</div>\n\n<!-- Textual addon -->\n<div class=\"input-group\">\n  <span class=\"input-group-text text-heading\">Options</span>\n  <select class=\"form-select\">\n    <option>Choose one...</option>\n    <option>One</option>\n    <option>Two</option>\n    <option>Three</option>\n    <option>Four</option>\n    <option>Five</option>\n  </select>\n</div>\n\n<!-- Checkbox addon -->\n<div class=\"input-group\">\n  <div class=\"input-group-text\">\n    <input class=\"form-check-input\" type=\"checkbox\">\n  </div>\n  <input class=\"form-control\" type=\"text\" placeholder=\"Checkbox here\">\n</div>\n\n<!-- Radio button addon -->\n<div class=\"input-group\">\n  <div class=\"input-group-text\">\n    <input class=\"form-check-input\" type=\"radio\" name=\"radio\">\n  </div>\n  <input class=\"form-control\" type=\"text\" placeholder=\"Radio button here\">\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Multiple inputs */}
        <section id={"ig-multiple-inputs"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Multiple inputs</h2>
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
            <div className={"tab-pane fade show active"} id={"preview4"} role={"tabpanel"} style={{ "maxWidth": "40rem" }}>
              <div className={"input-group mb-4"}>
                <span className={"input-group-text text-dark"}>First & last name</span>
                <input className={"form-control"} type={"text"} placeholder={"First name"} />
                <input className={"form-control"} type={"text"} placeholder={"Last name"} />
              </div>
              <div className={"input-group"}>
                <input className={"form-control"} type={"time"} defaultValue={"07:45"} />
                <input className={"form-control"} type={"time"} defaultValue={"09:00"} />
                <span className={"input-group-text"}>
                  <i className={"bx bx-time fs-base"}></i>
                </span>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Multiple inputs (addon on the left) -->\n<div class=\"input-group\">\n  <span class=\"input-group-text text-dark\">First &amp; last name</span>\n  <input class=\"form-control\" type=\"text\" placeholder=\"First name\">\n  <input class=\"form-control\" type=\"text\" placeholder=\"Last name\">\n</div>\n\n<!-- Multiple inputs (addon on the right) -->\n<div class=\"input-group\">\n  <input class=\"form-control\" type=\"time\" value=\"07:45\">\n  <input class=\"form-control\" type=\"time\" value=\"09:00\">\n  <span class=\"input-group-text\">\n    <i class=\"bx bx-time fs-lg\"></i>\n  </span>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Button addons */}
        <section id={"ig-addon-button"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Button addons</h2>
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
            <div className={"tab-pane fade show active"} id={"preview5"} role={"tabpanel"} style={{ "maxWidth": "40rem" }}>
              <div className={"input-group mb-4"}>
                <button className={"btn btn-primary"} type={"button"}>Button</button>
                <input className={"form-control"} type={"text"} placeholder={"Button on the left"} />
              </div>
              <div className={"input-group mb-4"}>
                <input className={"form-control"} type={"text"} placeholder={"Button on the right"} />
                <button className={"btn btn-primary"} type={"button"}>Button</button>
              </div>
              <div className={"input-group mb-4"}>
                <button className={"btn btn-primary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"}>Dropdown</button>
                <div className={"dropdown-menu my-1"}><a className={"dropdown-item"} href={"#"}>Action</a><a className={"dropdown-item"} href={"#"}>Another action</a><a className={"dropdown-item"} href={"#"}>Something else here</a></div>
                <input className={"form-control"} type={"text"} placeholder={"Dropdown on the left"} />
              </div>
              <div className={"input-group"}>
                <input className={"form-control"} type={"text"} placeholder={"Dropdown on the right"} />
                <button className={"btn btn-primary dropdown-toggle"} type={"button"} data-bs-toggle={"dropdown"}>Dropdown</button>
                <div className={"dropdown-menu dropdown-menu-end my-1"}><a className={"dropdown-item"} href={"#"}>Action</a><a className={"dropdown-item"} href={"#"}>Another action</a><a className={"dropdown-item"} href={"#"}>Something else here</a></div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Button addon on the left -->\n<div class=\"input-group\">\n  <button class=\"btn btn-primary\" type=\"button\">Button</button>\n  <input class=\"form-control\" type=\"text\" placeholder=\"Button on the left\">\n</div>\n\n<!-- Button addon on the right -->\n<div class=\"input-group\">\n  <input class=\"form-control\" type=\"text\" placeholder=\"Button on the right\">\n  <button class=\"btn btn-primary\" type=\"button\">Button</button>\n</div>\n\n<!-- Dropdown addon on the left -->\n<div class=\"input-group\">\n  <button class=\"btn btn-primary dropdown-toggle\" type=\"button\" data-bs-toggle=\"dropdown\">Dropdown</button>\n  <div class=\"dropdown-menu my-1\">\n    <a class=\"dropdown-item\" href=\"#\">Action</a>\n    <a class=\"dropdown-item\" href=\"#\">Another action</a>\n    <a class=\"dropdown-item\" href=\"#\">Something else here</a>\n  </div>\n  <input class=\"form-control\" type=\"text\" placeholder=\"Dropdown on the right\">\n</div>\n\n<!-- Dropdown addon on the right -->\n<div class=\"input-group\">\n  <input class=\"form-control\" type=\"text\" placeholder=\"Dropdown on the right\">\n  <button class=\"btn btn-primary dropdown-toggle\" type=\"button\" data-bs-toggle=\"dropdown\">Dropdown</button>\n  <div class=\"dropdown-menu dropdown-menu-end my-1\">\n    <a class=\"dropdown-item\" href=\"#\">Action</a>\n    <a class=\"dropdown-item\" href=\"#\">Another action</a>\n    <a class=\"dropdown-item\" href=\"#\">Something else here</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Sizing */}
        <section id={"ig-sizing"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Sizing</h2>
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
              <div className={"d-md-flex"}>
                <div className={"w-100 me-md-4 mb-md-0 mb-4"}>
                  <div className={"input-group input-group-lg mb-4"}>
                    <span className={"input-group-text"}>
                      <i className={"bx bx-lock fs-lg"}></i>
                    </span>
                    <input className={"form-control"} type={"password"} placeholder={"Password"} />
                  </div>
                  <div className={"input-group mb-4"}>
                    <span className={"input-group-text"}>
                      <i className={"bx bx-lock fs-base"}></i>
                    </span>
                    <input className={"form-control"} type={"password"} placeholder={"Password"} />
                  </div>
                  <div className={"input-group input-group-sm"}>
                    <span className={"input-group-text"}>
                      <i className={"bx bx-lock"}></i>
                    </span>
                    <input className={"form-control"} type={"password"} placeholder={"Password"} />
                  </div>
                </div>
                <div className={"w-100"}>
                  <div className={"input-group input-group-lg mb-4"}>
                    <select className={"form-select"}>
                      <option>Choose option</option>
                      <option>Option item 1</option>
                      <option>Option item 2</option>
                      <option>Option item 3</option>
                    </select>
                    <button className={"btn btn-primary"} type={"button"}>Submit</button>
                  </div>
                  <div className={"input-group mb-4"}>
                    <select className={"form-select"}>
                      <option>Choose option</option>
                      <option>Option item 1</option>
                      <option>Option item 2</option>
                      <option>Option item 3</option>
                    </select>
                    <button className={"btn btn-primary"} type={"button"}>Submit</button>
                  </div>
                  <div className={"input-group input-group-sm"}>
                    <select className={"form-select"}>
                      <option>Choose option</option>
                      <option>Option item 1</option>
                      <option>Option item 2</option>
                      <option>Option item 3</option>
                    </select>
                    <button className={"btn btn-primary"} type={"button"}>Submit</button>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Input group large -->\n<div class=\"input-group input-group-lg\">\n  ...\n</div>\n\n<!-- Input group normal -->\n<div class=\"input-group\">\n  ...\n</div>\n\n<!-- Input group small -->\n<div class=\"input-group input-group-sm\">\n  ...\n</div>"}</code></pre>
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
          <a href={"#ig-addon-position"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Addon position</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#ig-multiple-addons"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Multiple addons</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#ig-addon-types"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Different types</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#ig-multiple-inputs"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Multiple inputs</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#ig-addon-button"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Button addons</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#ig-sizing"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Sizing</a>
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
