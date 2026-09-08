import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/forms.html. Original HTML was not modified. */
export default function Forms(): JSX.Element {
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
                <a href={"forms.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Forms</a>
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
            <h1 className={"pb-1"}>Forms</h1>
            <p className={"text-muted fs-lg mb-2"}>Form control styles, layout options, and custom components.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/forms/overview/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>

        {/* Info alert */}
        <div className={"alert alert-info mt-5 mb-n1 mb-lg-0"} role={"alert"}>
          <div className={"d-flex"}>
            <i className={"bx bx-info-circle lead me-2 me-sm-3"}></i>
            <div className={"text-break"}>
              <p className={"mb-3"}><strong>Range slider</strong> depends on <strong>noUISlider plugin</strong>. Make sure to link to <strong>noUISlider css and js</strong> files in your document: <strong>assets/vendor/nouislider/dist/nouislider.min.css</strong> and <strong>assets/vendor/nouislider/dist/nouislider.min.js</strong>. Use this page as a reference.</p>
              <p className={"mb-0"}>To enable input text content formatting please make sure to link to <strong>Cleave.js</strong> plugin in your document: <strong>assets/vendor/cleave.js/dist/cleave.min.js</strong>. Use this page as a reference.</p>
            </div>
          </div>
        </div>
        

        {/* Supported input types */}
        <section id={"forms-types"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Supported input types</h2>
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
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"text-input"}>Text</label>
                <div className={"col-md-10"}>
                  <input className={"form-control"} type={"text"} id={"text-input"} defaultValue={"Artisanal kale"} />
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"search-input"}>Search</label>
                <div className={"col-md-10"}>
                  <input className={"form-control"} type={"search"} id={"search-input"} defaultValue={"How do I shoot web"} />
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"email-input"}>Email</label>
                <div className={"col-md-10"}>
                  <input className={"form-control"} type={"email"} id={"email-input"} defaultValue={"email@example.com"} />
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"url-input"}>URL</label>
                <div className={"col-md-10"}>
                  <input className={"form-control"} type={"url"} id={"url-input"} defaultValue={"https://getbootstrap.com"} />
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"tel-input"}>Phone</label>
                <div className={"col-md-10"}>
                  <input className={"form-control"} type={"tel"} id={"tel-input"} defaultValue={"1-(770)-334-2518"} />
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"pass-input"}>Password</label>
                <div className={"col-md-10"}>
                  <input className={"form-control"} type={"password"} id={"pass-input"} defaultValue={"mypasswordexample"} />
                </div>
              </div>
              <div className={"mb-4 row"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"textarea-input"}>Textarea</label>
                <div className={"col-md-10"}>
                  <textarea className={"form-control"} id={"textarea-input"} rows={5} defaultValue={"Hello World!"} />
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"select-input"}>Select</label>
                <div className={"col-md-10"}>
                  <select className={"form-select"} id={"select-input"}>
                    <option>Choose option...</option>
                    <option>Option item 1</option>
                    <option>Option item 2</option>
                    <option>Option item 3</option>
                  </select>
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"multiselect-input"}>Multiselect</label>
                <div className={"col-md-10"}>
                  <select className={"form-select"} id={"multiselect-input"} size={3} multiple>
                    <option>Option item 1</option>
                    <option>Option item 2</option>
                    <option>Option item 3</option>
                    <option>Option item 4</option>
                    <option>Option item 5</option>
                    <option>Option item 6</option>
                  </select>
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"file-input"}>File</label>
                <div className={"col-md-10"}>
                  <input className={"form-control"} type={"file"} id={"file-input"} />
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"number-input"}>Number</label>
                <div className={"col-md-10"}>
                  <input className={"form-control"} type={"number"} id={"number-input"} defaultValue={"37"} />
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"datalist-input"}>Datalist</label>
                <div className={"col-md-10"}>
                  <input type={"text"} className={"form-control"} list={"datalist-options"} id={"datalist-input"} placeholder={"Type to search..."} />
                  <datalist id={"datalist-options"}>
                    <option value={"San Francisco"}></option>
                    <option value={"New York"}></option>
                    <option value={"Seattle"}></option>
                    <option value={"Los Angeles"}></option>
                    <option value={"Chicago"}></option>
                  </datalist>
                </div>
              </div>
              <div className={"mb-4 row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"range-input"}>Range</label>
                <div className={"col-md-10"}>
                  <input className={"form-range"} type={"range"} id={"range-input"} />
                </div>
              </div>
              <div className={"row align-items-center"}>
                <label className={"col-md-2 col-form-label fs-sm"} htmlFor={"color-input"}>Color</label>
                <div className={"col-md-10"}>
                  <input className={"form-control form-control-color"} type={"color"} id={"color-input"} defaultValue={"#d946ef"} />
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Text input -->\n<div class=\"mb-4\">\n  <label for=\"text-input\" class=\"form-label\">Text</label>\n  <input class=\"form-control\" type=\"text\" id=\"text-input\" value=\"Artisanal kale\">\n</div>\n\n<!-- Search input -->\n<div class=\"mb-4\">\n  <label for=\"search-input\" class=\"form-label\">Search</label>\n  <input class=\"form-control\" type=\"search\" id=\"search-input\" value=\"How do I shoot web\">\n</div>\n\n<!-- Email input -->\n<div class=\"mb-4\">\n  <label for=\"email-input\" class=\"form-label\">Email</label>\n  <input class=\"form-control\" type=\"email\" id=\"email-input\" value=\"email@example.com\">\n</div>\n\n<!-- URL Input -->\n<div class=\"mb-4\">\n  <label for=\"url-input\" class=\"form-label\">URL</label>\n  <input class=\"form-control\" type=\"url\" id=\"url-input\" value=\"https://getbootstrap.com\">\n</div>\n\n<!-- Phone Input -->\n<div class=\"mb-4\">\n  <label for=\"tel-input\" class=\"form-label\">Phone</label>\n  <input class=\"form-control\" type=\"tel\" id=\"tel-input\" value=\"1-(770)-334-2518\">\n</div>\n\n<!-- Password Input -->\n<div class=\"mb-4\">\n  <label for=\"pass-input\" class=\"form-label\">Password</label>\n  <input class=\"form-control\" type=\"password\" id=\"pass-input\" value=\"mypasswordexample\">\n</div>\n\n<!-- Textarea -->\n<div class=\"mb-4\">\n  <label for=\"textarea-input\" class=\"form-label\">Textarea</label>\n  <textarea class=\"form-control\" id=\"textarea-input\" rows=\"5\">Hello World!</textarea>\n</div>\n\n<!-- Select -->\n<div class=\"mb-4\">\n  <label for=\"select-input\" class=\"form-label\">Select</label>\n  <select class=\"form-select\" id=\"select-input\">\n    <option>Choose option...</option>\n    <option>Option item 1</option>\n    <option>Option item 2</option>\n    <option>Option item 3</option>\n  </select>\n</div>\n\n<!-- Multiselect -->\n<div class=\"mb-4\">\n  <label for=\"multiselect-input\" class=\"form-label\">Multiselect</label>\n  <select class=\"form-select\" id=\"multiselect-input\" size=\"3\" multiple>\n    <option>Option item 1</option>\n    <option>Option item 2</option>\n    <option>Option item 3</option>\n    <option>Option item 4</option>\n    <option>Option item 5</option>\n    <option>Option item 6</option>\n  </select>\n</div>\n\n<!-- File input -->\n<div class=\"mb-4\">\n  <label for=\"file-input\" class=\"form-label\">File</label>\n  <input class=\"form-control\" type=\"file\" id=\"file-input\">\n</div>\n\n<!-- Number input -->\n<div class=\"mb-4\">\n  <label for=\"number-input\" class=\"form-label\">Number</label>\n  <input class=\"form-control\" type=\"number\" id=\"number-input\" value=\"37\">\n</div>\n\n<!-- Datalist -->\n<div class=\"mb-4\">\n  <label for=\"datalist-input\" class=\"form-label\">Datalist</label>\n  <input class=\"form-control\" type=\"text\" list=\"datalist-options\" id=\"datalist-input\" placeholder=\"Type to search...\">\n  <datalist id=\"datalist-options\">\n    <option value=\"San Francisco\">\n    <option value=\"New York\">\n    <option value=\"Seattle\">\n    <option value=\"Los Angeles\">\n    <option value=\"Chicago\">\n  </datalist>\n</div>\n\n<!-- Range input -->\n<div class=\"mb-4\">\n  <label for=\"range-input\" class=\"form-label\">Range</label>\n  <input class=\"form-control\" type=\"range\" id=\"range-input\">\n</div>\n\n<!-- Color input -->\n<div class=\"mb-4\">\n  <label for=\"color-input\" class=\"form-label\">Color</label>\n  <input class=\"form-control form-control-color\" type=\"color\" id=\"color-input\" value=\"#d946ef\">\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Floating labels */}
        <section id={"forms-floating-labels"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Floating labels</h2>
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
              <div className={"form-floating mb-4"}>
                <input className={"form-control"} type={"text"} id={"fl-text"} placeholder={"Your name"} />
                <label htmlFor={"fl-text"}>Your name</label>
              </div>
              <div className={"form-floating mb-4"}>
                <select className={"form-select"} id={"fl-select"}>
                  <option defaultChecked>Argentina</option>
                  <option>Belgium</option>
                  <option>France</option>
                  <option>Germany</option>
                  <option>Japan</option>
                  <option>Spain</option>
                  <option>USA</option>
                </select>
                <label htmlFor={"fl-select"}>Your country</label>
              </div>
              <div className={"form-floating"}>
                <textarea className={"form-control"} id={"fl-textarea"} style={{ "height": "8rem" }} placeholder={"Your message"}></textarea>
                <label htmlFor={"fl-textarea"}>Your message</label>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Floating label: Text input -->\n<div class=\"form-floating mb-4\">\n  <input class=\"form-control\" type=\"text\" id=\"fl-text\" placeholder=\"Your name\">\n  <label for=\"fl-text\">Your name</label>\n</div>\n\n<!-- Floating label: Select -->\n<div class=\"form-floating mb-4\">\n  <select class=\"form-select\" id=\"fl-select\">\n    <option selected>Argentina</option>\n    <option>Belgium</option>\n    <option>France</option>\n    <option>Germany</option>\n    <option>Japan</option>\n    <option>Spain</option>\n    <option>USA</option>\n  </select>\n  <label for=\"fl-select\">Your country</label>\n</div>\n\n<!-- Floating label: Textarea -->\n<div class=\"form-floating\">\n  <textarea class=\"form-control\" id=\"fl-textarea\" style=\"height: 8rem;\" placeholder=\"Your message\"></textarea>\n  <label for=\"fl-textarea\">Your message</label>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Password visibility toggle */}
        <section id={"forms-password-toggle"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Password visibility toggle</h2>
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
              <div style={{ "maxWidth": "25rem" }}>
                <label className={"form-label"} htmlFor={"pass-visibility"}>Password</label>
                <div className={"password-toggle"}>
                  <input className={"form-control"} type={"password"} id={"pass-visibility"} defaultValue={"hidden@password"} />
                  <label className={"password-toggle-btn"} aria-label={"Show/hide password"}>
                    <input className={"password-toggle-check"} type={"checkbox"} /><span className={"password-toggle-indicator"}></span>
                  </label>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Password visibility toggle -->\n<div class=\"password-toggle\">\n  <input class=\"form-control\" type=\"password\" value=\"hidden@password\">\n  <label class=\"password-toggle-btn\" aria-label=\"Show/hide password\">\n    <input class=\"password-toggle-check\" type=\"checkbox\">\n    <span class=\"password-toggle-indicator\"></span>\n  </label>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Checkboxes */}
        <section id={"forms-checkboxes"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Checkboxes</h2>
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
              <div className={"form-check mb-1"}>
                <input className={"form-check-input"} type={"checkbox"} id={"ex-check-1"} />
                <label className={"form-check-label"} htmlFor={"ex-check-1"}>Check this checkbox</label>
              </div>
              <div className={"form-check mb-1"}>
                <input className={"form-check-input"} type={"checkbox"} id={"ex-check-2"} defaultChecked />
                <label className={"form-check-label"} htmlFor={"ex-check-2"}>Uncheck this checkbox</label>
              </div>
              <div className={"form-check mb-1"}>
                <input className={"form-check-input"} type={"checkbox"} id={"ex-check-3"} disabled />
                <label className={"form-check-label"} htmlFor={"ex-check-3"}>Disabled checkbox</label>
              </div>
              <div className={"pt-3"}>
                <div className={"form-check form-check-inline"}>
                  <input className={"form-check-input"} type={"checkbox"} id={"ex-check-4"} />
                  <label className={"form-check-label"} htmlFor={"ex-check-4"}>Check this checkbox</label>
                </div>
                <div className={"form-check form-check-inline"}>
                  <input className={"form-check-input"} type={"checkbox"} id={"ex-check-5"} defaultChecked />
                  <label className={"form-check-label"} htmlFor={"ex-check-5"}>Uncheck this checkbox</label>
                </div>
                <div className={"form-check form-check-inline"}>
                  <input className={"form-check-input"} type={"checkbox"} id={"ex-check-6"} disabled />
                  <label className={"form-check-label"} htmlFor={"ex-check-6"}>Disabled checkbox</label>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Stacked checkboxes -->\n<div class=\"form-check\">\n  <input class=\"form-check-input\" type=\"checkbox\" id=\"ex-check-1\">\n  <label class=\"form-check-label\" for=\"ex-check-1\">Check this checkbox</label>\n</div>\n<div class=\"form-check\">\n  <input class=\"form-check-input\" type=\"checkbox\" id=\"ex-check-2\" checked>\n  <label class=\"form-check-label\" for=\"ex-check-2\">Uncheck this checkbox</label>\n</div>\n<div class=\"form-check\">\n  <input class=\"form-check-input\" type=\"checkbox\" id=\"ex-check-3\" disabled>\n  <label class=\"form-check-label\" for=\"ex-check-3\">Disabled checkbox</label>\n</div>\n\n<!-- Inline checkboxes -->\n<div class=\"form-check form-check-inline\">\n  <input class=\"form-check-input\" type=\"checkbox\" id=\"ex-check-4\">\n  <label class=\"form-check-label\" for=\"ex-check-4\">Check this checkbox</label>\n</div>\n<div class=\"form-check form-check-inline\">\n  <input class=\"form-check-input\" type=\"checkbox\" id=\"ex-check-5\" checked>\n  <label class=\"form-check-label\" for=\"ex-check-5\">Uncheck this checkbox</label>\n</div>\n<div class=\"form-check form-check-inline\">\n  <input class=\"form-check-input\" type=\"checkbox\" id=\"ex-check-6\" disabled>\n  <label class=\"form-check-label\" for=\"ex-check-6\">Disabled checkbox</label>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Radios */}
        <section id={"forms-radios"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Radios</h2>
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
              <div className={"form-check mb-1"}>
                <input className={"form-check-input"} type={"radio"} id={"ex-radio-1"} name={"radio"} />
                <label className={"form-check-label"} htmlFor={"ex-radio-1"}>Toggle this radio</label>
              </div>
              <div className={"form-check mb-1"}>
                <input className={"form-check-input"} type={"radio"} id={"ex-radio-2"} name={"radio"} defaultChecked />
                <label className={"form-check-label"} htmlFor={"ex-radio-2"}>Toggle this radio</label>
              </div>
              <div className={"form-check mb-1"}>
                <input className={"form-check-input"} type={"radio"} id={"ex-radio-3"} name={"radio"} disabled />
                <label className={"form-check-label"} htmlFor={"ex-radio-3"}>Disabled radio</label>
              </div>
              <div className={"pt-3"}>
                <div className={"form-check form-check-inline"}>
                  <input className={"form-check-input"} type={"radio"} id={"ex-radio-4"} name={"radio2"} />
                  <label className={"form-check-label"} htmlFor={"ex-radio-4"}>Toggle this radio</label>
                </div>
                <div className={"form-check form-check-inline"}>
                  <input className={"form-check-input"} type={"radio"} id={"ex-radio-5"} name={"radio2"} defaultChecked />
                  <label className={"form-check-label"} htmlFor={"ex-radio-5"}>Toggle this radio</label>
                </div>
                <div className={"form-check form-check-inline"}>
                  <input className={"form-check-input"} type={"radio"} id={"ex-radio-6"} name={"radio2"} disabled />
                  <label className={"form-check-label"} htmlFor={"ex-radio-6"}>Disabled radio</label>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Stacked radio buttons -->\n<div class=\"form-check\">\n  <input class=\"form-check-input\" type=\"radio\" id=\"ex-radio-1\" name=\"radio\">\n  <label class=\"form-check-label\" for=\"ex-radio-1\">Toggle this radio</label>\n</div>\n<div class=\"form-check\">\n  <input class=\"form-check-input\" type=\"radio\" id=\"ex-radio-2\" name=\"radio\" checked>\n  <label class=\"form-check-label\" for=\"ex-radio-2\">Toggle this radio</label>\n</div>\n<div class=\"form-check\">\n  <input class=\"form-check-input\" type=\"radio\" id=\"ex-radio-3\" name=\"radio\" disabled>\n  <label class=\"form-check-label\" for=\"ex-radio-3\">Disabled radio</label>\n</div>\n\n<!-- Inline radio buttons -->\n<div class=\"form-check form-check-inline\">\n  <input class=\"form-check-input\" type=\"radio\" id=\"ex-radio-4\" name=\"radio2\">\n  <label class=\"form-check-label\" for=\"ex-radio-4\">Toggle this radio</label>\n</div>\n<div class=\"form-check form-check-inline\">\n  <input class=\"form-check-input\" type=\"radio\" id=\"ex-radio-5\" name=\"radio2\" checked>\n  <label class=\"form-check-label\" for=\"ex-radio-5\">Toggle this radio</label>\n</div>\n<div class=\"form-check form-check-inline\">\n  <input class=\"form-check-input\" type=\"radio\" id=\"ex-radio-6\" name=\"radio2\" disabled>\n  <label class=\"form-check-label\" for=\"ex-radio-6\">Disabled radio</label>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Switches */}
        <section id={"forms-switches"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Switches</h2>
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
              <div className={"form-check form-switch mb-3"}>
                <input className={"form-check-input"} type={"checkbox"} id={"customSwitch1"} />
                <label className={"form-check-label"} htmlFor={"customSwitch1"}>Toggle this switch element</label>
              </div>
              <div className={"form-check form-switch mb-3"}>
                <input className={"form-check-input"} type={"checkbox"} id={"customSwitch2"} defaultChecked />
                <label className={"form-check-label"} htmlFor={"customSwitch2"}>Toggle this switch element</label>
              </div>
              <div className={"form-check form-switch"}>
                <input className={"form-check-input"} type={"checkbox"} id={"customSwitch3"} disabled />
                <label className={"form-check-label"} htmlFor={"customSwitch3"}>Disabled switch element</label>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Switch -->\n<div class=\"form-check form-switch\">\n  <input type=\"checkbox\" class=\"form-check-input\" id=\"customSwitch1\">\n  <label class=\"form-check-label\" for=\"customSwitch1\">Toggle this switch element</label>\n</div>\n\n<!-- Checked switch -->\n<div class=\"form-check form-switch\">\n  <input type=\"checkbox\" class=\"form-check-input\" id=\"customSwitch2\" checked>\n  <label class=\"form-check-label\" for=\"customSwitch2\">Toggle this switch element</label>\n</div>\n\n<!-- Disabled switch -->\n<div class=\"form-check form-switch\">\n  <input type=\"checkbox\" class=\"form-check-input\" id=\"customSwitch3\" disabled>\n  <label class=\"form-check-label\" for=\"customSwitch3\">Disabled switch element</label>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Theme mode switch */}
        <section id={"forms-theme-mode-switch"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Theme mode switch</h2>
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
              <div className={"form-check form-switch mode-switch mt-1"}>
                <input type={"checkbox"} className={"form-check-input"} id={"theme-mode-1"} />
                <label className={"form-check-label d-none d-sm-block d-lg-none d-xl-block"} htmlFor={"theme-mode-1"}>Light</label>
                <label className={"form-check-label d-none d-sm-block d-lg-none d-xl-block"} htmlFor={"theme-mode-1"}>Dark</label>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html7"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Theme mode switch. Can be used oly once on the page! -->\n<div class=\"form-check form-switch mode-switch\" data-bs-toggle=\"mode\">\n  <input type=\"checkbox\" class=\"form-check-input\" id=\"theme-mode\">\n  <label class=\"form-check-label d-none d-sm-block d-lg-none d-xl-block\" for=\"theme-mode\">Light</label>\n  <label class=\"form-check-label d-none d-sm-block d-lg-none d-xl-block\" for=\"theme-mode\">Dark</label>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Range slider (noUISlider) */}
        <section id={"forms-range-slider"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Range slider (noUISlider)</h2>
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
              <h6 className={"fs-sm"}>Two handles + inputs</h6>
              <div className={"range-slider mb-4 pb-3"} data-start-min={"280"} data-start-max={"720"} data-min={"0"} data-max={"1000"} data-step={"1"} data-tooltip-prefix={"$"} style={{ "maxWidth": "20rem" }}>
                <div className={"range-slider-ui"}></div>
                <div className={"d-flex align-items-center"}>
                  <div className={"w-50"}>
                    <div className={"input-group"}>
                      <span className={"input-group-text px-2"}>
                        <i className={"bx bx-dollar mx-1"}></i>
                      </span>
                      <input className={"form-control form-control-sm range-slider-value-min"} type={"number"} />
                    </div>
                  </div>
                  <div className={"mx-1 px-2 fs-xs"}>—</div>
                  <div className={"w-50"}>
                    <div className={"input-group"}>
                      <span className={"input-group-text px-2"}>
                        <i className={"bx bx-dollar mx-1"}></i>
                      </span>
                      <input className={"form-control form-control-sm range-slider-value-max"} type={"number"} />
                    </div>
                  </div>
                </div>
              </div>
              <h6 className={"fs-sm"}>With value scale (pips)</h6>
              <div className={"range-slider mb-4 pb-3"} data-start-min={"250"} data-start-max={"680"} data-min={"0"} data-max={"1000"} data-step={"1"} data-pips={"true"} data-tooltip-prefix={"$"} style={{ "maxWidth": "20rem" }}>
                <div className={"range-slider-ui"}></div>
                <div className={"d-flex align-items-center"}>
                  <div className={"w-50"}>
                    <div className={"input-group"}>
                      <span className={"input-group-text px-2"}>
                        <i className={"bx bx-dollar mx-1"}></i>
                      </span>
                      <input className={"form-control form-control-sm range-slider-value-min"} type={"number"} />
                    </div>
                  </div>
                  <div className={"mx-1 px-2 fs-xs"}>—</div>
                  <div className={"w-50"}>
                    <div className={"input-group"}>
                      <span className={"input-group-text px-2"}>
                        <i className={"bx bx-dollar mx-1"}></i>
                      </span>
                      <input className={"form-control form-control-sm range-slider-value-max"} type={"number"} />
                    </div>
                  </div>
                </div>
              </div>
              <h6 className={"fs-sm"}>One handle + no inputs</h6>
              <div className={"range-slider"} data-start-min={"450"} data-min={"0"} data-max={"1000"} data-step={"1"} data-tooltip-prefix={"$"} style={{ "maxWidth": "20rem" }}>
                <div className={"range-slider-ui"}></div>
                <input className={"form-control range-slider-value-min"} type={"hidden"} />
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html8"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Range slider: Two handles + inputs -->\n<div class=\"range-slider\" data-start-min=\"280\" data-start-max=\"720\" data-min=\"0\" data-max=\"1000\" data-step=\"1\" data-tooltip-prefix=\"$\">\n  <div class=\"range-slider-ui\"></div>\n  <div class=\"d-flex align-items-center\">\n    <div class=\"w-50\">\n      <div class=\"input-group\">\n        <span class=\"input-group-text px-2\">\n          <i class=\"bx bx-dollar mx-1\"></i>\n        </span>\n        <input class=\"form-control form-control-sm range-slider-value-min\" type=\"number\">\n      </div>\n    </div>\n    <div class=\"mx-1 px-2 fs-xs\">—</div>\n    <div class=\"w-50\">\n      <div class=\"input-group\">\n        <span class=\"input-group-text px-2\">\n          <i class=\"bx bx-dollar mx-1\"></i>\n        </span>\n        <input class=\"form-control form-control-sm range-slider-value-max\" type=\"number\">\n      </div>\n    </div>\n  </div>\n</div>\n  \n<!-- Range slider: With value scale (pips) -->\n<div class=\"range-slider\" data-start-min=\"250\" data-start-max=\"680\" data-min=\"0\" data-max=\"1000\" data-step=\"1\" data-pips=\"true\" data-tooltip-prefix=\"$\">\n  <div class=\"range-slider-ui\"></div>\n  <div class=\"d-flex align-items-center\">\n    <div class=\"w-50\">\n      <div class=\"input-group\">\n        <span class=\"input-group-text px-2\">\n          <i class=\"bx bx-dollar mx-1\"></i>\n        </span>\n        <input class=\"form-control form-control-sm range-slider-value-min\" type=\"number\">\n      </div>\n    </div>\n    <div class=\"mx-1 px-2 fs-xs\">—</div>\n    <div class=\"w-50\">\n      <div class=\"input-group\">\n        <span class=\"input-group-text px-2\">\n          <i class=\"bx bx-dollar mx-1\"></i>\n        </span>\n        <input class=\"form-control form-control-sm range-slider-value-max\" type=\"number\">\n      </div>\n    </div>\n  </div>\n</div>\n\n<!-- Range slider: One handle + no inputs -->\n<div class=\"range-slider\" data-start-min=\"450\" data-min=\"0\" data-max=\"1000\" data-step=\"1\" data-tooltip-prefix=\"$\">\n  <div class=\"range-slider-ui\"></div>\n  <input class=\"form-control range-slider-value-min\" type=\"hidden\">\n</div>\n"}</code></pre>
            </div>
          </div>
        </section>


        {/* Sizing */}
        <section id={"forms-sizing"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Sizing</h2>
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
              <div className={"d-sm-flex"}>
                <div className={"w-100 me-4"}>
                  <div className={"mb-3"}>
                    <label className={"form-label fs-base"} htmlFor={"input-lg"}>Large input</label>
                    <input className={"form-control form-control-lg"} id={"input-lg"} type={"text"} placeholder={"Large input placeholder"} />
                  </div>
                  <div className={"mb-3"}>
                    <label className={"form-label"} htmlFor={"input-normal"}>Normal input</label>
                    <input className={"form-control"} id={"input-normal"} type={"text"} placeholder={"Normal input placeholder"} />
                  </div>
                  <div className={"mb-3 mb-sm-0"}>
                    <label className={"form-label fs-xs"} htmlFor={"input-sm"}>Small input</label>
                    <input className={"form-control form-control-sm"} id={"input-sm"} type={"text"} placeholder={"Small input placeholder"} />
                  </div>
                </div>
                <div className={"w-100"}>
                  <div className={"mb-3"}>
                    <label className={"form-label fs-base"} htmlFor={"select-lg"}>Large select</label>
                    <select className={"form-select form-select-lg"} id={"select-lg"}>
                      <option>Large select option</option>
                      <option>Option item 1</option>
                      <option>Option item 2</option>
                      <option>Option item 3</option>
                    </select>
                  </div>
                  <div className={"mb-3"}>
                    <label className={"form-label"} htmlFor={"select-normal"}>Normal select</label>
                    <select className={"form-select"} id={"select-normal"}>
                      <option>Normal select option</option>
                      <option>Option item 1</option>
                      <option>Option item 2</option>
                      <option>Option item 3</option>
                    </select>
                  </div>
                  <div className={"mb-3 mb-sm-0"}>
                    <label className={"form-label fs-xs"} htmlFor={"select-sm"}>Small select</label>
                    <select className={"form-select form-select-sm"} id={"select-sm"}>
                      <option>Small select option</option>
                      <option>Option item 1</option>
                      <option>Option item 2</option>
                      <option>Option item 3</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html9"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Large input -->\n<div class=\"mb-3\">\n  <label class=\"form-label fs-base\" for=\"input-lg\">Large input</label>\n  <input class=\"form-control form-control-lg\" id=\"input-lg\" type=\"text\" placeholder=\"Large input placeholder\">\n</div>\n\n<!-- Normal input -->\n<div class=\"mb-3\">\n  <label for=\"input-normal\" class=\"form-label\">Normal input</label>\n  <input class=\"form-control\" id=\"input-normal\" type=\"text\" placeholder=\"Normal input placeholder\">\n</div>\n\n<!-- Small input -->\n<div class=\"mb-3\">\n  <label class=\"form-label fs-xs\" for=\"input-sm\">Small input</label>\n  <input class=\"form-control form-control-sm\" id=\"input-sm\" type=\"text\" placeholder=\"Small input placeholder\">\n</div>\n\n<!-- Large select -->\n<div class=\"mb-3\">\n  <label class=\"form-label fs-base\" for=\"select-lg\">Large select</label>\n  <select class=\"form-select form-select-lg\" id=\"select-lg\">\n    <option>Large select option</option>\n    <option>Option item 1</option>\n    <option>Option item 2</option>\n    <option>Option item 3</option>\n  </select>\n</div>\n\n<!-- Normal select -->\n<div class=\"mb-3\">\n  <label class=\"form-label\" for=\"select-normal\">Normal select</label>\n  <select class=\"form-select\" id=\"select-normal\">\n    <option>Normal select option</option>\n    <option>Option item 1</option>\n    <option>Option item 2</option>\n    <option>Option item 3</option>\n  </select>\n</div>\n\n<!-- Small select -->\n<div class=\"mb-3\">\n  <label class=\"form-label fs-xs\" for=\"select-sm\">Small select</label>\n  <select class=\"form-select form-select-sm\" id=\"select-sm\">\n    <option>Small select option</option>\n    <option>Option item 1</option>\n    <option>Option item 2</option>\n    <option>Option item 3</option>\n  </select>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Readonly & disabled */}
        <section id={"forms-disabled"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Readonly & disabled</h2>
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
            <div className={"tab-pane fade show active"} id={"preview10"} role={"tabpanel"} style={{ "maxWidth": "25rem" }}>
              <div className={"mb-3"}>
                <input className={"form-control"} type={"text"} placeholder={"Readonly input here..."} readOnly />
              </div>
              <div className={"mb-3"}>
                <input className={"form-control"} type={"text"} id={"disabled-input"} placeholder={"Disabled input here..."} disabled />
              </div>
              <div className={"mb-3"}>
                <select className={"form-select"} id={"disabled-select-input"} disabled>
                  <option>Disabled select here...</option>
                  <option>Option item 1</option>
                  <option>Option item 2</option>
                  <option>Option item 3</option>
                </select>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html10"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Readonly input -->\n<input class=\"form-control\" type=\"text\" placeholder=\"Readonly input here...\" readonly>\n\n<!-- Disabled input -->\n<input class=\"form-control\" type=\"text\" placeholder=\"Disabled input here...\" disabled>\n\n<!-- Disabled select -->\n<select class=\"form-select\" disabled>\n  <option>Disabled select here...</option>\n  <option>Option item 1</option>\n  <option>Option item 2</option>\n  <option>Option item 3</option>\n</select>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Inline form */}
        <section id={"forms-inline"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Inline form</h2>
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
              <form className={"row row-cols-sm-auto g-3 align-items-center"}>
                <div className={"col-12"}>
                  <input className={"form-control"} id={"inline-form-input"} type={"text"} placeholder={"Full name"} />
                </div>
                <div className={"col-12"}>
                  <select className={"form-select"} id={"inline-form-select"}>
                    <option defaultChecked>Choose...</option>
                    <option value={"1"}>One</option>
                    <option value={"2"}>Two</option>
                    <option value={"3"}>Three</option>
                  </select>
                </div>
                <div className={"col-12"}>
                  <div className={"form-check"}>
                    <input className={"form-check-input"} id={"inline-form-check"} type={"checkbox"} />
                    <label className={"form-check-label"} htmlFor={"inline-form-check"}>Remember me</label>
                  </div>
                </div>
                <div className={"col-12"}>
                  <button className={"btn btn-primary"} type={"submit"}>Submit</button>
                </div>
              </form>
            </div>
            <div className={"tab-pane fade"} id={"html11"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Inline form -->\n<form class=\"row row-cols-sm-auto g-3 align-items-center\">\n  <div class=\"col-12\">\n    <input class=\"form-control\" id=\"inline-form-input\" type=\"text\" placeholder=\"Username\">\n  </div>\n  <div class=\"col-12\">\n    <select class=\"form-select\" id=\"inline-form-select\">\n      <option selected>Choose...</option>\n      <option value=\"1\">One</option>\n      <option value=\"2\">Two</option>\n      <option value=\"3\">Three</option>\n    </select>\n  </div>\n  <div class=\"col-12\">\n    <div class=\"form-check\">\n      <input class=\"form-check-input\" id=\"inline-form-check\" type=\"checkbox\">\n      <label class=\"form-check-label\" for=\"inline-form-check\">Remember me</label>\n    </div>\n  </div>\n  <div class=\"col-12\">\n    <button class=\"btn btn-primary\" type=\"submit\">Submit</button>\n  </div>\n</form>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Help text */}
        <section id={"forms-help-text"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Help text</h2>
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
              <div style={{ "maxWidth": "28rem" }}>
                <label className={"form-label"} htmlFor={"help-text-input"}>Password</label>
                <input className={"form-control"} type={"password"} id={"help-text-input"} placeholder={"Your password here"} />
                <div className={"form-text"}>Your password must be 8-20 characters long, contain letters and numbers, and must not contain spaces, special characters, or emoji.</div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html12"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Form help text -->\n<label for=\"help-text-input\" class=\"form-label\">Password</label>\n<input class=\"form-control\" type=\"password\" id=\"help-text-input\" placeholder=\"Your password here\">\n<div class=\"form-text\">Your password must be 8-20 characters long, contain letters and numbers, and must not contain spaces, special characters, or emoji.</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Validation: status text */}
        <section id={"forms-validation-text"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Validation: status text</h2>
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
              <form className={"needs-validation"} style={{ "maxWidth": "55rem" }} noValidate>
                <div className={"row"}>
                  <div className={"col-md-4 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationCustom01"}>First name</label>
                    <input className={"form-control"} type={"text"} id={"validationCustom01"} placeholder={"First name"} defaultValue={"John"} required />
                    <div className={"valid-feedback"}>Looks good!</div>
                  </div>
                  <div className={"col-md-4 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationCustom02"}>Last name</label>
                    <input className={"form-control"} type={"text"} id={"validationCustom02"} placeholder={"Last name"} defaultValue={"Doe"} required />
                    <div className={"valid-feedback"}>Looks good!</div>
                  </div>
                  <div className={"col-md-4 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationCustomUsername"}>Username</label>
                    <input className={"form-control"} type={"text"} id={"validationCustomUsername"} placeholder={"Username"} required />
                    <div className={"invalid-feedback"}>Please choose a username.</div>
                    <div className={"valid-feedback"}>Looks good!</div>
                  </div>
                </div>
                <div className={"row"}>
                  <div className={"col-md-6 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationCustom03"}>City</label>
                    <select className={"form-select"} id={"validationCustom03"} required>
                      <option value={""}>Choose city...</option>
                      <option value={"Dallas"}>Dallas</option>
                      <option value={"Houston"}>Houston</option>
                      <option value={"Los Angeles"}>Los Angeles</option>
                      <option value={"Miami"}>Miami</option>
                      <option value={"New York"}>New York</option>
                    </select>
                    <div className={"invalid-feedback"}>Please provide a valid city.</div>
                    <div className={"valid-feedback"}>Looks good!</div>
                  </div>
                  <div className={"col-md-3 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationCustom04"}>State</label>
                    <select className={"form-select"} id={"validationCustom04"} required>
                      <option value={""}>Choose state...</option>
                      <option value={"Arizona"}>Arizona</option>
                      <option value={"Colorado"}>Colorado</option>
                      <option value={"Florida"}>Florida</option>
                      <option value={"Indiana"}>Indiana</option>
                      <option value={"Kentucky"}>Kentucky</option>
                      <option value={"Texas"}>Texas</option>
                    </select>
                    <div className={"invalid-feedback"}>Please provide a valid state.</div>
                    <div className={"valid-feedback"}>Looks good!</div>
                  </div>
                  <div className={"col-md-3 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationCustom05"}>Zip</label>
                    <input className={"form-control"} type={"text"} id={"validationCustom05"} placeholder={"Zip"} required />
                    <div className={"invalid-feedback"}>Please provide a valid zip.</div>
                    <div className={"valid-feedback"}>Looks good!</div>
                  </div>
                </div>
                <div className={"mb-3 py-2"}>
                  <div className={"form-check"}>
                    <input className={"form-check-input"} type={"checkbox"} id={"invalidCheck"} required />
                    <label className={"form-check-label"} htmlFor={"invalidCheck"}>Agree to terms and conditions</label>
                    <div className={"invalid-feedback"}>You must agree before submitting.</div>
                  </div>
                </div>
                <button className={"btn btn-primary"} type={"submit"}>Submit Form</button>
              </form>
            </div>
            <div className={"tab-pane fade"} id={"html13"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Forms validation: status text -->\n<form class=\"needs-validation\" novalidate>\n  <div class=\"row\">\n    <div class=\"col-md-4 mb-3\">\n      <label for=\"validationCustom01\" class=\"form-label\">First name</label>\n      <input class=\"form-control\" type=\"text\" id=\"validationCustom01\" placeholder=\"First name\" value=\"John\" required>\n      <div class=\"valid-feedback\">Looks good!</div>\n    </div>\n    <div class=\"col-md-4 mb-3\">\n      <label for=\"validationCustom02\" class=\"form-label\">Last name</label>\n      <input class=\"form-control\" type=\"text\" id=\"validationCustom02\" placeholder=\"Last name\" value=\"Doe\" required>\n      <div class=\"valid-feedback\">Looks good!</div>\n    </div>\n    <div class=\"col-md-4 mb-3\">\n      <label for=\"validationCustomUsername\" class=\"form-label\">Username</label>\n      <input class=\"form-control\" type=\"text\" id=\"validationCustomUsername\" placeholder=\"Username\" required>\n      <div class=\"invalid-feedback\">Please choose a username.</div>\n      <div class=\"valid-feedback\">Looks good!</div>\n    </div>\n  </div>\n  <div class=\"row\">\n    <div class=\"col-md-6 mb-3\">\n      <label for=\"validationCustom03\" class=\"form-label\">City</label>\n      <select class=\"form-select\" id=\"validationCustom03\" required>\n        <option value=\"\">Choose city...</option>\n        <option value=\"Dallas\">Dallas</option>\n        <option value=\"Houston\">Houston</option>\n        <option value=\"Los Angeles\">Los Angeles</option>\n        <option value=\"Miami\">Miami</option>\n        <option value=\"New York\">New York</option>\n      </select>\n      <div class=\"invalid-feedback\">Please provide a valid city.</div>\n      <div class=\"valid-feedback\">Looks good!</div>\n    </div>\n    <div class=\"col-md-3 mb-3\">\n      <label for=\"validationCustom04\" class=\"form-label\">State</label>\n      <select class=\"form-select\" id=\"validationCustom04\" required>\n        <option value=\"\">Choose state...</option>\n        <option value=\"Arizona\">Arizona</option>\n        <option value=\"Colorado\">Colorado</option>\n        <option value=\"Florida\">Florida</option>\n        <option value=\"Indiana\">Indiana</option>\n        <option value=\"Kentucky\">Kentucky</option>\n        <option value=\"Texas\">Texas</option>\n      </select>\n      <div class=\"invalid-feedback\">Please provide a valid state.</div>\n      <div class=\"valid-feedback\">Looks good!</div>\n    </div>\n    <div class=\"col-md-3 mb-3\">\n      <label for=\"validationCustom05\" class=\"form-label\">Zip</label>\n      <input class=\"form-control\" type=\"text\" id=\"validationCustom05\" placeholder=\"Zip\" required>\n      <div class=\"invalid-feedback\">Please provide a valid zip.</div>\n      <div class=\"valid-feedback\">Looks good!</div>\n    </div>\n  </div>\n  <div class=\"mb-3\">\n    <div class=\"form-check\">\n      <input class=\"form-check-input\" type=\"checkbox\" id=\"invalidCheck\" required>\n      <label class=\"form-check-label\" for=\"invalidCheck\">Agree to terms and conditions</label>\n      <div class=\"invalid-feedback\">You must agree before submitting.</div>\n    </div>\n  </div>\n  <button class=\"btn btn-primary\" type=\"submit\">Submit Form</button>\n</form>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Validation: status tooltips */}
        <section id={"forms-validation-tooltips"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Validation: status tooltips</h2>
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
              <form className={"needs-validation"} style={{ "maxWidth": "55rem" }} noValidate>
                <div className={"row"}>
                  <div className={"col-md-4 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationTooltip01"}>First name</label>
                    <input className={"form-control"} type={"text"} id={"validationTooltip01"} placeholder={"First name"} defaultValue={"John"} required />
                    <div className={"valid-tooltip"}>Looks good!</div>
                  </div>
                  <div className={"col-md-4 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationTooltip02"}>Last name</label>
                    <input className={"form-control"} type={"text"} id={"validationTooltip02"} placeholder={"Last name"} defaultValue={"Doe"} required />
                    <div className={"valid-tooltip"}>Looks good!</div>
                  </div>
                  <div className={"col-md-4 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationTooltipUsername"}>Username</label>
                    <input className={"form-control"} type={"text"} id={"validationTooltipUsername"} placeholder={"Username"} required />
                    <div className={"invalid-tooltip"}>Please choose a username.</div>
                    <div className={"valid-tooltip"}>Looks good!</div>
                  </div>
                </div>
                <div className={"row"}>
                  <div className={"col-md-6 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationTooltip03"}>City</label>
                    <select className={"form-select"} id={"validationTooltip03"} required>
                      <option value={""}>Choose city...</option>
                      <option value={"Dallas"}>Dallas</option>
                      <option value={"Houston"}>Houston</option>
                      <option value={"Los Angeles"}>Los Angeles</option>
                      <option value={"Miami"}>Miami</option>
                      <option value={"New York"}>New York</option>
                    </select>
                    <div className={"invalid-tooltip"}>Please provide a valid city.</div>
                    <div className={"valid-tooltip"}>Looks good!</div>
                  </div>
                  <div className={"col-md-3 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationTooltip04"}>State</label>
                    <select className={"form-select"} id={"validationTooltip04"} required>
                      <option value={""}>Choose state...</option>
                      <option value={"Arizona"}>Arizona</option>
                      <option value={"Colorado"}>Colorado</option>
                      <option value={"Florida"}>Florida</option>
                      <option value={"Indiana"}>Indiana</option>
                      <option value={"Kentucky"}>Kentucky</option>
                      <option value={"Texas"}>Texas</option>
                    </select>
                    <div className={"invalid-tooltip"}>Please provide a valid state.</div>
                    <div className={"valid-tooltip"}>Looks good!</div>
                  </div>
                  <div className={"col-md-3 mb-3"}>
                    <label className={"form-label"} htmlFor={"validationTooltip05"}>Zip</label>
                    <input className={"form-control"} type={"text"} id={"validationTooltip05"} placeholder={"Zip"} required />
                    <div className={"invalid-tooltip"}>Please provide a valid zip.</div>
                    <div className={"valid-tooltip"}>Looks good!</div>
                  </div>
                </div>
                <div className={"mb-3 py-2"}>
                  <div className={"form-check"}>
                    <input className={"form-check-input"} type={"checkbox"} id={"invalidCheck01"} required />
                    <label className={"form-check-label"} htmlFor={"invalidCheck01"}>Agree to terms and conditions</label>
                    <div className={"invalid-tooltip"}>You must agree before submitting.</div>
                  </div>
                </div>
                <button className={"btn btn-primary"} type={"submit"}>Submit Form</button>
              </form>
            </div>
            <div className={"tab-pane fade"} id={"html14"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Forms validation: status tooltips -->\n<form class=\"needs-validation\" novalidate>\n  <div class=\"row\">\n    <div class=\"col-md-4 mb-3\">\n      <label for=\"validationTooltip01\" class=\"form-label\">First name</label>\n      <input class=\"form-control\" type=\"text\" id=\"validationTooltip01\" placeholder=\"First name\" value=\"John\" required>\n      <div class=\"valid-tooltip\">Looks good!</div>\n    </div>\n    <div class=\"col-md-4 mb-3\">\n      <label for=\"validationTooltip02\" class=\"form-label\">Last name</label>\n      <input class=\"form-control\" type=\"text\" id=\"validationTooltip02\" placeholder=\"Last name\" value=\"Doe\" required>\n      <div class=\"valid-tooltip\">Looks good!</div>\n    </div>\n    <div class=\"col-md-4 mb-3\">\n      <label for=\"validationTooltipUsername\" class=\"form-label\">Username</label>\n      <input class=\"form-control\" type=\"text\" id=\"validationTooltipUsername\" placeholder=\"Username\" required>\n      <div class=\"invalid-tooltip\">Please choose a username.</div>\n      <div class=\"valid-tooltip\">Looks good!</div>\n    </div>\n  </div>\n  <div class=\"row\">\n    <div class=\"col-md-6 mb-3\">\n      <label for=\"validationTooltip03\" class=\"form-label\">City</label>\n      <select class=\"form-select\" id=\"validationTooltip03\" required>\n        <option value=\"\">Choose city...</option>\n        <option value=\"Dallas\">Dallas</option>\n        <option value=\"Houston\">Houston</option>\n        <option value=\"Los Angeles\">Los Angeles</option>\n        <option value=\"Miami\">Miami</option>\n        <option value=\"New York\">New York</option>\n      </select>\n      <div class=\"invalid-tooltip\">Please provide a valid city.</div>\n      <div class=\"valid-tooltip\">Looks good!</div>\n    </div>\n    <div class=\"col-md-3 mb-3\">\n      <label for=\"validationTooltip04\" class=\"form-label\">State</label>\n      <select class=\"form-select\" id=\"validationTooltip04\" required>\n        <option value=\"\">Choose state...</option>\n        <option value=\"Arizona\">Arizona</option>\n        <option value=\"Colorado\">Colorado</option>\n        <option value=\"Florida\">Florida</option>\n        <option value=\"Indiana\">Indiana</option>\n        <option value=\"Kentucky\">Kentucky</option>\n        <option value=\"Texas\">Texas</option>\n      </select>\n      <div class=\"invalid-tooltip\">Please provide a valid state.</div>\n      <div class=\"valid-tooltip\">Looks good!</div>\n    </div>\n    <div class=\"col-md-3 mb-3\">\n      <label for=\"validationTooltip05\" class=\"form-label\">Zip</label>\n      <input class=\"form-control\" type=\"text\" id=\"validationTooltip05\" placeholder=\"Zip\" required>\n      <div class=\"invalid-tooltip\">Please provide a valid zip.</div>\n      <div class=\"valid-tooltip\">Looks good!</div>\n    </div>\n  </div>\n  <div class=\"mb-3\">\n    <div class=\"form-check\">\n      <input class=\"form-check-input\" type=\"checkbox\" id=\"invalidCheck01\" required>\n      <label class=\"form-check-label\" for=\"invalidCheck01\">Agree to terms and conditions</label>\n      <div class=\"invalid-tooltip\">You must agree before submitting.</div>\n    </div>\n  </div>\n  <button class=\"btn btn-primary\" type=\"submit\">Submit Form</button>\n</form>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Input mask (Formatted content) */}
        <section id={"forms-formatted"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Input mask (Formatted content)</h2>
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
            <div className={"tab-pane fade show active"} id={"preview15"} role={"tabpanel"} style={{ "maxWidth": "25rem" }}>
              <div className={"mb-3"}>
                <label htmlFor={"cardFormat"} className={"form-label"}>Card number</label>
                <div className={"d-flex align-items-center border rounded-3"}>
                  <input type={"text"} className={"form-control border-0 bg-transparent shadow-none"} id={"cardFormat"} data-format={"{\"creditCard\": true}"} placeholder={"Enter credit card number"} />
                  <div className={"p-3"}>
                    <div className={"credit-card-icon"}></div>
                  </div>
                </div>
                <ul className={"list-unstyled fs-sm pt-2"}>
                  <li className={"mb-1"}>
                    <span className={"fw-semibold"}>Amex:</span> starts with 34/37
                  </li>
                  <li className={"mb-1"}>
                    <span className={"fw-semibold"}>VISA:</span> starts with 4
                  </li>
                  <li className={"mb-1"}>
                    <span className={"fw-semibold"}>Diners Club:</span> starts with 300-305/309
                  </li>
                  <li className={"mb-1"}>
                    <span className={"fw-semibold"}>MasterCard:</span> starts with 51-55/22-27
                  </li>
                  <li className={"mb-1"}>
                    <span className={"fw-semibold"}>JCB:</span> starts with 35/2131/1800
                  </li>
                  <li className={"mb-1"}>
                    <span className={"fw-semibold"}>Discover:</span> starts with 6011/65/644-649
                  </li>
                </ul>
              </div>

              <div className={"mb-3"}>
                <label htmlFor={"phoneFormat"} className={"form-label"}>Phone</label>
                <input type={"tel"} className={"form-control"} id={"phoneFormat"} data-format={"{\"numericOnly\": true, \"delimiters\": [\"+1 \", \" \", \" \"], \"blocks\": [0, 3, 3, 2]}"} placeholder={"+1 ___ ___ __"} />
              </div>

              <div className={"mb-3"}>
                <label htmlFor={"dateFormat"} className={"form-label"}>Date</label>
                <input type={"text"} className={"form-control"} id={"dateFormat"} data-format={"{\"date\": true, \"delimiter\": \"-\", \"datePattern\": [\"Y\", \"m\", \"d\"]}"} placeholder={"yyyy-mm-dd"} />
              </div>

              <div className={"mb-3"}>
                <label htmlFor={"dateShortFormat"} className={"form-label"}>Date short</label>
                <input type={"text"} className={"form-control"} id={"dateShortFormat"} data-format={"{\"date\": true, \"datePattern\": [\"m\", \"y\"]}"} placeholder={"mm/yy"} />
              </div>

              <div className={"mb-3"}>
                <label htmlFor={"timeFormat"} className={"form-label"}>Time</label>
                <input type={"text"} className={"form-control"} id={"timeFormat"} data-format={"{\"time\": true, \"timePattern\": [\"h\", \"m\"]}"} placeholder={"hh:mm"} />
              </div>

              <div className={"mb-3"}>
                <label htmlFor={"customFormat"} className={"form-label"}>Custom blocks</label>
                <input type={"text"} className={"form-control"} id={"customFormat"} data-format={"{\"blocks\": [4, 3, 3, 4, 2], \"delimiters\": [\".\", \" \", \"/\", \"-\"]}"} placeholder={"blocks:[4, 3, 3, 4, 2], delimiters: ['.', ' ', '/', '-']"} />
              </div>

              <div className={"mb-3"}>
                <label htmlFor={"prefixFormat"} className={"form-label"}>Prefix + uppercase</label>
                <input type={"text"} className={"form-control"} id={"prefixFormat"} data-format={"{\"prefix\": \"PREFIX\", \"delimiter\": \"-\", \"blocks\": [6, 4, 5, 3], \"uppercase\": true}"} />
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html15"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Format: Credit card number -->\n<div class=\"mb-3\">\n  <label for=\"cardFormat\" class=\"form-label\">Card number</label>\n  <div class=\"d-flex align-items-center border rounded-3\">\n    <input type=\"text\" class=\"form-control border-0 bg-transparent shadow-none\" id=\"cardFormat\" data-format='{\"creditCard\": true}' placeholder=\"Enter credit card number\">\n    <div class=\"p-3\">\n      <div class=\"credit-card-icon\"></div>\n    </div>\n  </div>\n</div>\n\n<!-- Format: Phone -->\n<div class=\"mb-3\">\n  <label for=\"phoneFormat\" class=\"form-label\">Phone</label>\n  <input type=\"tel\" class=\"form-control\" id=\"phoneFormat\" data-format='{\"numericOnly\": true, \"delimiters\": [\"+1 \", \" \", \" \"], \"blocks\": [0, 3, 3, 2]}' placeholder=\"+1 ___ ___ __\">\n</div>\n\n<!-- Format: Date long -->\n<div class=\"mb-3\">\n  <label for=\"dateFormat\" class=\"form-label\">Date</label>\n  <input type=\"text\" class=\"form-control\" id=\"dateFormat\" data-format='{\"date\": true, \"delimiter\": \"-\", \"datePattern\": [\"Y\", \"m\", \"d\"]}' placeholder=\"yyyy-mm-dd\">\n</div>\n\n<!-- Format: Date short -->\n<div class=\"mb-3\">\n  <label for=\"dateShortFormat\" class=\"form-label\">Date short</label>\n  <input type=\"text\" class=\"form-control\" id=\"dateShortFormat\" data-format='{\"date\": true, \"datePattern\": [\"m\", \"y\"]}' placeholder=\"mm/yy\">\n</div>\n\n<!-- Format: Time -->\n<div class=\"mb-3\">\n  <label for=\"timeFormat\" class=\"form-label\">Time</label>\n  <input type=\"text\" class=\"form-control\" id=\"timeFormat\" data-format='{\"time\": true, \"timePattern\": [\"h\", \"m\"]}' placeholder=\"hh:mm\">\n</div>\n\n<!-- Format: Custom blocks -->\n<div class=\"mb-3\">\n  <label for=\"customFormat\" class=\"form-label\">Custom blocks</label>\n  <input type=\"text\" class=\"form-control\" id=\"customFormat\" data-format='{\"blocks\": [4, 3, 3, 4, 2], \"delimiters\": [\".\", \" \", \"/\", \"-\"]}' placeholder=\"blocks:[4, 3, 3, 4, 2], delimiters: ['.', ' ', '/', '-']\">\n</div>\n\n<!-- Format: Prefix + uppercase -->\n<div class=\"mb-3\">\n  <label for=\"prefixFormat\" class=\"form-label\">Prefix + uppercase</label>\n  <input type=\"text\" class=\"form-control\" id=\"prefixFormat\" data-format='{\"prefix\": \"PREFIX\", \"delimiter\": \"-\", \"blocks\": [6, 4, 5, 3], \"uppercase\": true}'>\n</div>"}</code></pre>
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
          <a href={"#forms-types"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Supported input types</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-floating-labels"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Floating labels</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-password-toggle"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Password visibility toggle</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-checkboxes"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Checkboxes</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-radios"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Radios</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-switches"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Switches</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-theme-mode-switch"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Theme mode switch</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-range-slider"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Range slider</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-sizing"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Sizing</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-disabled"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Readonly & disabled</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-inline"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Inline form</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-help-text"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Help text</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-validation-text"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Validation: status text</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-validation-tooltips"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Validation: status tooltips</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#forms-formatted"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Input mask (Formatted content)</a>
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
