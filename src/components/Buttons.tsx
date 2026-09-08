import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/buttons.html. Original HTML was not modified. */
export default function Buttons(): JSX.Element {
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
                <a href={"buttons.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Buttons</a>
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
            <h1 className={"pb-1"}>Buttons</h1>
            <p className={"text-muted fs-lg mb-2"}>Custom button styles for actions in forms, dialogs, and more with support for multiple sizes, states, and more.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/buttons/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>
        

        {/* Solid (default) */}
        <section id={"buttons-solid"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Solid (default)</h2>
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
              <button className={"btn btn-primary my-1 me-1"} type={"button"}>Primary</button>
              <button className={"btn btn-secondary my-1 me-1"} type={"button"}>Secondary</button>
              <button className={"btn btn-success my-1 me-1"} type={"button"}>Success</button>
              <button className={"btn btn-danger my-1 me-1"} type={"button"}>Danger</button>
              <button className={"btn btn-warning my-1 me-1"} type={"button"}>Warning</button>
              <button className={"btn btn-info my-1 me-1"} type={"button"}>Info</button>
              <div className={"d-inline-block my-1 me-1 p-2 bg-dark"}>
                <button className={"btn btn-light"} type={"button"}>Light</button>
              </div>
              <button className={"btn btn-dark my-1 me-1"} type={"button"}>Dark</button>
              <button className={"btn btn-link my-1"} type={"button"}>Link</button>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary solid button -->\n<button type=\"button\" class=\"btn btn-primary\">Primary</button>\n\n<!-- Secondary solid button -->\n<button type=\"button\" class=\"btn btn-secondary\">Secondary</button>\n\n<!-- Success solid button -->\n<button type=\"button\" class=\"btn btn-success\">Success</button>\n\n<!-- Danger solid button -->\n<button type=\"button\" class=\"btn btn-danger\">Danger</button>\n\n<!-- Warning solid button -->\n<button type=\"button\" class=\"btn btn-warning\">Warning</button>\n\n<!-- Info solid button -->\n<button type=\"button\" class=\"btn btn-info\">Info</button>\n\n<!-- Light solid button -->\n<button type=\"button\" class=\"btn btn-light\">Info</button>\n\n<!-- Dark solid button -->\n<button type=\"button\" class=\"btn btn-dark\">Dark</button>\n\n<!-- Link button -->\n<button type=\"button\" class=\"btn btn-link\">Link</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Outline */}
        <section id={"buttons-outline"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Outline</h2>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview2"} role={"tabpanel"}>
              <button className={"btn btn-outline-primary my-1 me-1"} type={"button"}>Primary</button>
              <button className={"btn btn-outline-secondary my-1 me-1"} type={"button"}>Secondary</button>
              <button className={"btn btn-outline-success my-1 me-1"} type={"button"}>Success</button>
              <button className={"btn btn-outline-danger my-1 me-1"} type={"button"}>Danger</button>
              <button className={"btn btn-outline-warning my-1 me-1"} type={"button"}>Warning</button>
              <button className={"btn btn-outline-info my-1 me-1"} type={"button"}>Info</button>
              <div className={"d-inline-block my-1 me-1 p-2 bg-dark"}>
                <button className={"btn btn-outline-light"} type={"button"}>Light</button>
              </div>
              <button className={"btn btn-outline-dark my-1"} type={"button"}>Dark</button>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary outline button -->\n<button type=\"button\" class=\"btn btn-outline-primary\">Primary</button>\n\n<!-- Secondary outline button -->\n<button type=\"button\" class=\"btn btn-outline-secondary\">Secondary</button>\n\n<!-- Success outline button -->\n<button type=\"button\" class=\"btn btn-outline-success\">Success</button>\n\n<!-- Danger outline button -->\n<button type=\"button\" class=\"btn btn-outline-danger\">Danger</button>\n\n<!-- Warning outline button -->\n<button type=\"button\" class=\"btn btn-outline-warning\">Warning</button>\n\n<!-- Info outline button -->\n<button type=\"button\" class=\"btn btn-outline-info\">Info</button>\n\n<!-- Light outline button -->\n<button type=\"button\" class=\"btn btn-outline-light\">Info</button>\n\n<!-- Dark outline button -->\n<button type=\"button\" class=\"btn btn-outline-dark\">Dark</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Buttons with shadow */}
        <section id={"buttons-shadow"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Buttons with shadow</h2>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview3"} role={"tabpanel"}>
              <button className={"btn btn-primary shadow-primary my-1 me-1"} type={"button"}>Primary</button>
              <button className={"btn btn-secondary shadow-secondary my-1 me-1"} type={"button"}>Secondary</button>
              <button className={"btn btn-success shadow-success my-1 me-1"} type={"button"}>Success</button>
              <button className={"btn btn-danger shadow-danger my-1 me-1"} type={"button"}>Danger</button>
              <button className={"btn btn-warning shadow-warning my-1 me-1"} type={"button"}>Warning</button>
              <button className={"btn btn-info shadow-info my-1 me-1"} type={"button"}>Info</button>
              <button className={"btn btn-light shadow-secondary my-1 me-1"} type={"button"}>Light</button>
              <button className={"btn btn-dark shadow-dark my-1"} type={"button"}>Dark</button>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary button with shadow -->\n<button type=\"button\" class=\"btn btn-primary shadow-primary\">Primary</button>\n\n<!-- Secondary button with shadow -->\n<button type=\"button\" class=\"btn btn-secondary shadow-secondary\">Secondary</button>\n\n<!-- Success button with shadow -->\n<button type=\"button\" class=\"btn btn-success shadow-success\">Success</button>\n\n<!-- Danger button with shadow -->\n<button type=\"button\" class=\"btn btn-danger shadow-danger\">Danger</button>\n\n<!-- Warning button with shadow -->\n<button type=\"button\" class=\"btn btn-warning shadow-warning\">Warning</button>\n\n<!-- Info button with shadow -->\n<button type=\"button\" class=\"btn btn-info shadow-info\">Info</button>\n\n<!-- Light button with shadow -->\n<button type=\"button\" class=\"btn btn-light shadow-secondary\">Info</button>\n\n<!-- Dark button with shadow -->\n<button type=\"button\" class=\"btn btn-dark shadow-dark\">Dark</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Gradient buttons */}
        <section id={"buttons-gradient"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Gradient buttons</h2>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview9"} role={"tabpanel"}>
              <button className={"btn btn-primary bg-gradient my-1 me-1"} type={"button"}>Primary</button>
              <button className={"btn btn-success bg-gradient my-1 me-1"} type={"button"}>Success</button>
              <button className={"btn btn-danger bg-gradient my-1 me-1"} type={"button"}>Danger</button>
              <button className={"btn btn-warning bg-gradient my-1 me-1"} type={"button"}>Warning</button>
              <button className={"btn btn-info bg-gradient my-1 me-1"} type={"button"}>Info</button>
              <button className={"btn btn-dark bg-gradient my-1"} type={"button"}>Dark</button>
            </div>
            <div className={"tab-pane fade"} id={"html9"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Primary gradient button -->\n<button type=\"button\" class=\"btn btn-primary bg-gradient\">Primary</button>\n\n<!-- Success gradient button -->\n<button type=\"button\" class=\"btn btn-success bg-gradient\">Success</button>\n\n<!-- Danger gradient button -->\n<button type=\"button\" class=\"btn btn-danger bg-gradient\">Danger</button>\n\n<!-- Warning gradient button -->\n<button type=\"button\" class=\"btn btn-warning bg-gradient\">Warning</button>\n\n<!-- Info gradient button -->\n<button type=\"button\" class=\"btn btn-info bg-gradient\">Info</button>\n\n<!-- Dark gradient button -->\n<button type=\"button\" class=\"btn btn-dark bg-gradient\">Dark</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Icons */}
        <section id={"buttons-icons"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Icons</h2>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview4"} role={"tabpanel"}>
              <button className={"btn btn-outline-secondary my-1 me-2"} type={"button"}>
                <i className={"bx bx-user fs-lg me-2"}></i>
                Profile
              </button>
              <button className={"btn btn-secondary btn-icon my-1 me-2"} type={"button"} aria-label={"Upload"}>
                <i className={"bx bx-upload"}></i>
              </button>
              <button className={"btn btn-outline-danger btn-icon my-1 me-2"} type={"button"} aria-label={"Dismiss"}>
                <i className={"bx bx-error-circle"}></i>
              </button>
              <button className={"btn btn-success btn-icon my-1 me-2"} type={"button"} aria-label={"Confirm"}>
                <i className={"bx bx-check-circle"}></i>
              </button>
              <button className={"btn btn-warning btn-icon rounded-circle my-1 me-2"} type={"button"} aria-label={"Rate"}>
                <i className={"bx bx-star"}></i>
              </button>
              <button className={"btn btn-outline-info btn-icon rounded-circle my-1 me-2"} type={"button"} aria-label={"Notify"}>
                <i className={"bx bx-bell"}></i>
              </button>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Secondary outline button with text and icon -->\n<button class=\"btn btn-outline-secondary\" type=\"button\">\n  <i class=\"bx bx-user fs-lg me-2\"></i>\n  Profile\n</button>\n\n<!-- Secondary solid icon button -->\n<button class=\"btn btn-secondary btn-icon\" type=\"button\" aria-label=\"Upload\">\n  <i class=\"bx bx-upload\"></i>\n</button>\n\n<!-- Danger outline icon button -->\n<button class=\"btn btn-outline-danger btn-icon\" type=\"button\" aria-label=\"Dismiss\">\n  <i class=\"bx bx-error-circle\"></i>\n</button>\n\n<!-- Success solid icon button -->\n<button class=\"btn btn-success btn-icon\" type=\"button\" aria-label=\"Confirm\">\n  <i class=\"bx bx-check-circle\"></i>\n</button>\n\n<!-- Warning circle solid icon button -->\n<button class=\"btn btn-warning btn-icon rounded-circle\" type=\"button\" aria-label=\"Rate\">\n  <i class=\"bx bx-star\"></i>\n</button>\n\n<!-- Info circle outline icon button -->\n<button class=\"btn btn-outline-info btn-icon rounded-circle\" type=\"button\" aria-label=\"Notify\">\n  <i class=\"bx bx-bell\"></i>\n</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Market buttons */}
        <section id={"buttons-market"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Market buttons</h2>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview5"} role={"tabpanel"}>
              <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 my-1 me-2"}>
                <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
                <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
              </a>
              <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 my-1 me-2"}>
                <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
                <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
              </a>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- App Store button -->\n<a href=\"#\" class=\"btn btn-dark btn-lg px-3 py-2\">\n  <img src=\"assets/img/market/appstore-light.svg\" class=\"light-mode-img\" width=\"124\" alt=\"App Store\">\n  <img src=\"assets/img/market/appstore-dark.svg\" class=\"dark-mode-img\" width=\"124\" alt=\"App Store\">\n</a>\n\n<!-- Google Play button -->\n<a href=\"#\" class=\"btn btn-dark btn-lg px-3 py-2\">\n  <img src=\"assets/img/market/googleplay-light.svg\" class=\"light-mode-img\" width=\"139\" alt=\"Google Play\">\n  <img src=\"assets/img/market/googleplay-dark.svg\" class=\"dark-mode-img\" width=\"139\" alt=\"Google Play\">\n</a>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Shapes */}
        <section id={"buttons-shapes"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Shapes</h2>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview6"} role={"tabpanel"}>
              <button className={"btn btn-primary my-1 me-2"} type={"button"}>Rounded</button>
              <button className={"btn btn-primary rounded-pill my-1 me-2"} type={"button"}>Pill button</button>
              <button className={"btn btn-primary rounded-0 my-1"} type={"button"}>Square</button>
              <div className={"pt-2"}></div>
              <button className={"btn btn-outline-primary my-1 me-2"} type={"button"}>Rounded</button>
              <button className={"btn btn-outline-primary rounded-pill my-1 me-2"} type={"button"}>Pill button</button>
              <button className={"btn btn-outline-primary rounded-0 my-1"} type={"button"}>Square</button>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Rounded solid button -->\n<button type=\"button\" class=\"btn btn-primary\">Rounded</button>\n\n<!-- Pill solid button -->\n<button type=\"button\" class=\"btn btn-primary rounded-pill\">Pill button</button>\n\n<!-- Square solid button -->\n<button type=\"button\" class=\"btn btn-primary rounded-0\">Square</button>\n\n<!-- Rounded outline button -->\n<button type=\"button\" class=\"btn btn-outline-primary\">Rounded</button>\n\n<!-- Pill outline button -->\n<button type=\"button\" class=\"btn btn-outline-primary rounded-pill\">Pill button</button>\n\n<!-- Square outline button -->\n<button type=\"button\" class=\"btn btn-outline-primary rounded-0\">Square</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Sizes */}
        <section id={"buttons-sizes"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Sizes</h2>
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
              <button className={"btn btn-primary btn-lg mb-2 me-1"} type={"button"}>Large button</button>
              <button className={"btn btn-primary mb-2 me-1"} type={"button"}>Normal button</button>
              <button className={"btn btn-primary btn-sm mb-2"} type={"button"}>Small button</button>
              <div className={"pt-2"}></div>
              <button className={"btn btn-outline-primary btn-lg mb-2 me-1"} type={"button"}>Large button</button>
              <button className={"btn btn-outline-primary mb-2 me-1"} type={"button"}>Normal button</button>
              <button className={"btn btn-outline-primary btn-sm mb-2"} type={"button"}>Small button</button>
              <div className={"row mx-n1 pt-2"}>
                <div className={"col-sm-6 px-1"}>
                  <button className={"btn btn-primary w-100 mb-3 mb-sm-0"} type={"button"}>Block level button</button>
                </div>
                <div className={"col-sm-6 px-1"}>
                  <button className={"btn btn-outline-primary w-100 mb-3 mb-sm-0"} type={"button"}>Block level button</button>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html7"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Large solid button -->\n<button type=\"button\" class=\"btn btn-primary btn-lg\">Large button</button>\n\n<!-- Normal solid button -->\n<button type=\"button\" class=\"btn btn-primary\">Normal button</button>\n\n<!-- Small solid button -->\n<button type=\"button\" class=\"btn btn-primary btn-sm\">Small button</button>\n\n<!-- Large outline button -->\n<button type=\"button\" class=\"btn btn-outline-primary btn-lg\">Large button</button>\n\n<!-- Normal outline button -->\n<button type=\"button\" class=\"btn btn-outline-primary\">Normal button</button>\n\n<!-- Small outline button -->\n<button type=\"button\" class=\"btn btn-outline-primary btn-sm\">Small button</button>\n\n<!-- Block solid button -->\n<button type=\"button\" class=\"btn btn-primary w-100\">Block level button</button>\n\n<!-- Block outline button -->\n<button type=\"button\" class=\"btn btn-outline-primary w-100\">Block level button</button>"}</code></pre>
            </div>
          </div>
        </section>


        {/* States */}
        <section id={"buttons-states"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>States</h2>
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
          <div className={"tab-content"}>
            <div className={"tab-pane fade show active"} id={"preview8"} role={"tabpanel"}>
              <button className={"btn btn-primary active my-1 me-1"} type={"button"}>Active</button>
              <button className={"btn btn-secondary active my-1 me-1"} type={"button"}>Active</button>
              <button className={"btn btn-primary disabled my-1 me-1"} type={"button"}>Disabled</button>
              <button className={"btn btn-secondary disabled my-1 me-1"} type={"button"}>Disabled</button>
              <button className={"btn btn-primary my-1 me-1"} type={"button"} data-bs-toggle={"button"}>Button toggle</button>
              <button className={"btn btn-primary pe-none my-1 me-1"} type={"button"}>
                <span className={"spinner-border spinner-border-sm me-2"} role={"status"} aria-hidden={"true"}>
                  <span className={"visually-hidden"}>Loading...</span>
                </span>
                Loading
              </button>
              <button className={"btn btn-secondary pe-none my-1"} type={"button"}>
                <span className={"spinner-grow spinner-grow-sm me-2"} role={"status"} aria-hidden={"true"}>
                  <span className={"visually-hidden"}>Loading...</span>
                </span>
                Loading
              </button>
            </div>
            <div className={"tab-pane fade"} id={"html8"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Active primary button -->\n<button type=\"button\" class=\"btn btn-primary active\">Active</button>\n\n<!-- Active secondary button -->\n<button type=\"button\" class=\"btn btn-secondary active\">Active</button>\n\n<!-- Disabled primary button -->\n<button type=\"button\" class=\"btn btn-primary disabled\">Disabled</button>\n\n<!-- Disabled secondary button -->\n<button type=\"button\" class=\"btn btn-secondary disabled\">Disabled</button>\n\n<!-- Button toggle -->\n<button type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"button\">Button toggle</button>\n\n<!-- Loading state: Primary button + border spinner -->\n<button type=\"button\" class=\"btn btn-primary pe-none\">\n  <span class=\"spinner-border spinner-border-sm\" role=\"status\" aria-hidden=\"true\">\n    <span class=\"visually-hidden\">Loading...</span>\n  </span>\n</button>\n\n<!-- Loading state: Secondary button + growing spinner -->\n<button type=\"button\" class=\"btn btn-secondary pe-none\">\n  <span class=\"spinner-grow spinner-grow-sm\" role=\"status\" aria-hidden=\"true\">\n    <span class=\"visually-hidden\">Loading...</span>\n  </span>\n</button>"}</code></pre>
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
          <a href={"#buttons-solid"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Solid (default)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#buttons-outline"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Outline</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#buttons-shadow"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Buttons with shadow</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#buttons-gradient"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Gradient buttons</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#buttons-icons"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Icons</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#buttons-market"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Market buttons</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#buttons-shapes"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Shapes</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#buttons-sizes"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Sizes</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#buttons-states"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>States</a>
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
