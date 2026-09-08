import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/typography.html. Original HTML was not modified. */
export default function Typography(): JSX.Element {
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
                <a href={"typography.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Typography</a>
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
            <h1 className={"pb-1"}>Typography</h1>
            <p className={"text-muted fs-lg mb-2"}>Headings, body text, lists, blockquotes and more.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/content/typography/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>


        {/* Headings */}
        <section id={"type-headings"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Headings</h2>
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
              <h1>h1. Silicon heading</h1>
              <hr className={"my-0"} />
              <h2 className={"pt-3"}>h2. Silicon heading</h2>
              <hr className={"my-0"} />
              <h3 className={"pt-3"}>h3. Silicon heading</h3>
              <hr className={"my-0"} />
              <h4 className={"pt-3"}>h4. Silicon heading</h4>
              <hr className={"my-0"} />
              <h5 className={"pt-3"}>h5. Silicon heading</h5>
              <hr className={"my-0"} />
              <h6 className={"pt-3 mb-0"}>h6. Silicon heading</h6>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Headings -->\n<h1>h1. Createx heading</h1>\n<h2>h2. Createx heading</h2>\n<h3>h3. Createx heading</h3>\n<h4>h4. Createx heading</h4>\n<h5>h5. Createx heading</h5>\n<h6>h6. Createx heading</h6>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Display headings */}
        <section id={"type-displays"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Display headings</h2>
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
              <h1 className={"display-1"}>Display 1</h1>
              <hr className={"my-0"} />
              <h1 className={"display-2 pt-3"}>Display 2</h1>
              <hr className={"my-0"} />
              <h1 className={"display-3 pt-3"}>Display 3</h1>
              <hr className={"my-0"} />
              <h1 className={"display-4 pt-3"}>Display 4</h1>
              <hr className={"my-0"} />
              <h1 className={"display-5 pt-3"}>Display 5</h1>
              <hr className={"my-0"} />
              <h1 className={"display-6 pt-3 mb-0"}>Display 6</h1>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Display headings -->\n<h1 class=\"display-1\">Display 1</h1>\n<h1 class=\"display-2\">Display 2</h1>\n<h1 class=\"display-3\">Display 3</h1>\n<h1 class=\"display-4\">Display 4</h1>\n<h1 class=\"display-5\">Display 5</h1>\n<h1 class=\"display-6\">Display 6</h1>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Body text sizes */}
        <section id={"type-body-text"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Body text sizes</h2>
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
              <p className={"fs-1"}><span className={"fw-bold"}>fs-1. </span>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"fs-2"}><span className={"fw-bold"}>fs-2. </span>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"fs-3"}><span className={"fw-bold"}>fs-3. </span>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"fs-4"}><span className={"fw-bold"}>fs-4. </span>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"fs-5"}><span className={"fw-bold"}>fs-5. </span>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"fs-6"}><span className={"fw-bold"}>fs-6. </span>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"lead"}> <span className={"fw-bold"}>Lead. </span>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"fs-lg"}> <strong>Large. </strong>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p><strong>Normal. </strong>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"fs-sm"}><strong>Small. </strong>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
              <p className={"fs-xs mb-md-0"}><strong>Extra small. </strong>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers d-flex"}><code className={"lang-html"}>{"<!-- Body text sizes -->\n<p class=\"fs-1\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"fs-2\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"fs-3\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"fs-4\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"fs-5\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"fs-6\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"lead\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"fs-lg\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"fs-sm\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>\n<p class=\"fs-xs\">Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor</p>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Inline text elements */}
        <section id={"type-inline"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Inline text elements</h2>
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
              <p>You can use the mark tag to <mark>highlight</mark> text.</p>
              <p>
                <del>This line of text is meant to be treated as deleted text.</del>
              </p>
              <p>
                <s>This line of text is meant to be treated as no longer accurate.</s>
              </p>
              <p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>
              <p>
                <u>This line of text will render as underlined.</u>
              </p>
              <p><small>This line of text is meant to be treated as fine print.</small></p>
              <p><strong>This line rendered as bold text.</strong></p>
              <p><em>This line rendered as italicized text.</em></p>
              <p className={"mb-0"}><a href={"#"}>Inline link</a></p>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Inline text elements -->\n<p>You can use the mark tag to <mark>highlight</mark> text.</p>\n<p><del>This line of text is meant to be treated as deleted text.</del></p>\n<p><s>This line of text is meant to be treated as no longer accurate.</s></p>\n<p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>\n<p><u>This line of text will render as underlined.</u></p>\n<p><small>This line of text is meant to be treated as fine print.</small></p>\n<p><strong>This line rendered as bold text.</strong></p>\n<p><em>This line rendered as italicized text.</em></p>\n<p><a href=\"#\">Inline link</a></p>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Abbreviations */}
        <section id={"type-abbreviations"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Abbreviations</h2>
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
              <p><abbr title={"attribute"}>attr</abbr></p>
              <p className={"mb-0"}><abbr className={"initialism"} title={"HyperText Markup Language"}>HTML</abbr></p>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Abbreviations -->\n<p><abbr title=\"attribute\">attr</abbr></p>\n<p><abbr class=\"initialism\" title=\"HyperText Markup Language\">HTML</abbr></p>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Blockquote */}
        <section id={"type-blockquote"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Blockquote</h2>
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
              <figure className={"mb-0"}>
                <blockquote className={"blockquote"}>
                  <p>A well-known quote, contained in a blockquote element.</p>
                </blockquote>
                <figcaption className={"blockquote-footer mb-0"}>
                  Someone famous in <cite title={"Source Title"}>Source Title</cite>
                </figcaption>
              </figure>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Blockquote -->\n<figure>\n  <blockquote class=\"blockquote\">\n    <p>A well-known quote, contained in a blockquote element.</p>\n  </blockquote>\n  <figcaption class=\"blockquote-footer\">\n    Someone famous in <cite title=\"Source Title\">Source Title</cite>\n  </figcaption>\n</figure>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Lists: Unordered and ordered */}
        <section id={"type-lists"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Lists: Unordered and ordered</h2>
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
                <div className={"col-sm-6"}>
                  <ul className={"mb-sm-0"}>
                    <li>Lorem ipsum dolor sit amet</li>
                    <li>Consectetur adipiscing elit</li>
                    <li>Integer molestie lorem at massa</li>
                    <li>Facilisis in pretium nisl aliquet</li>
                    <li>Nulla volutpat aliquam velit</li>
                  </ul>
                </div>
                <div className={"col-sm-6"}>
                  <ol className={"mb-0"}>
                    <li>Lorem ipsum dolor sit amet</li>
                    <li>Consectetur adipiscing elit</li>
                    <li>Integer molestie lorem at massa</li>
                    <li>Facilisis in pretium nisl aliquet</li>
                    <li>Nulla volutpat aliquam velit</li>
                  </ol>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html7"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Unordered list -->\n<ul>\n  <li>Lorem ipsum dolor sit amet</li>\n  <li>Consectetur adipiscing elit</li>\n  <li>Integer molestie lorem at massa</li>\n  <li>Facilisis in pretium nisl aliquet</li>\n  <li>Nulla volutpat aliquam velit</li>\n</ul>\n\n<!-- Ordered list -->\n<ol>\n  <li>Lorem ipsum dolor sit amet</li>\n  <li>Consectetur adipiscing elit</li>\n  <li>Integer molestie lorem at massa</li>\n  <li>Facilisis in pretium nisl aliquet</li>\n  <li>Nulla volutpat aliquam velit</li>\n</ol>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Lists: Unstyled */}
        <section id={"type-lists-unstyled"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Lists: Unstyled</h2>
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
              <ul className={"list-unstyled mb-0"}>
                <li>Lorem ipsum dolor sit amet</li>
                <li>Consectetur adipiscing elit</li>
                <li>Integer molestie lorem at massa
                  <ul>
                    <li>Phasellus iaculis neque</li>
                    <li>Purus sodales ultricies</li>
                    <li>Vestibulum laoreet porttitor sem</li>
                  </ul>
                </li>
                <li>Faucibus porta lacus fringilla vel</li>
                <li>Aenean sit amet erat nunc</li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html8"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Unstyled list -->\n<ul class=\"list-unstyled\">\n  <li>Lorem ipsum dolor sit amet</li>\n  <li>Consectetur adipiscing elit</li>\n  <li>Integer molestie lorem at massa</li>\n    <ul>\n      <li>Phasellus iaculis neque</li>\n      <li>Purus sodales ultricies</li>\n      <li>Vestibulum laoreet porttitor sem</li>\n    </ul>\n  </li>\n  <li>Faucibus porta lacus fringilla vel</li>\n  <li>Aenean sit amet erat nunc</li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Lists: Inline */}
        <section id={"type-lists-inline"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Lists: Inline</h2>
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
              <ul className={"list-inline mb-0"}>
                <li className={"list-inline-item"}>Lorem ipsum dolor</li>
                <li className={"list-inline-item"}>Consectetur adipiscing</li>
                <li className={"list-inline-item"}>Integer molestie</li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html9"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Inline list -->\n<ul class=\"list-inline\">\n  <li class=\"list-inline-item\">Lorem ipsum dolor</li>\n  <li class=\"list-inline-item\">Consectetur adipiscing</li>\n  <li class=\"list-inline-item\">Integer molestie</li>\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Description list basic example */}
        <section id={"type-description-list"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Description list basic example</h2>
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
              <dl className={"mb-0"}>
                <dt>Description lists</dt>
                <dd>A description list is perfect for defining terms.</dd>
                <dt>Malesuada porta</dt>
                <dd>Etiam porta sem malesuada magna mollis euismod.</dd>
                <dt>Euismod</dt>
                <dd>Vestibulum id ligula porta felis euismod semper eget lacinia odio sem nec elit.</dd>
              </dl>
            </div>
            <div className={"tab-pane fade"} id={"html10"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Description list basic example -->\n<dl>\n  <dt>Description lists</dt>\n  <dd>A description list is perfect for defining terms.</dd>\n  <dt>Malesuada porta</dt>\n  <dd>Etiam porta sem malesuada magna mollis euismod.</dd>\n  <dt>Euismod</dt>\n  <dd>Vestibulum id ligula porta felis euismod semper eget lacinia odio sem nec elit.</dd>\n</dl>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Description list alignment */}
        <section id={"type-description-list-align"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Description list alignment</h2>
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
              <dl className={"row mb-0"}>
                <dt className={"col-sm-3"}>Description lists</dt>
                <dd className={"col-sm-9"}>A description list is perfect for defining terms.</dd>
                <dt className={"col-sm-3"}>Euismod</dt>
                <dd className={"col-sm-9"}>
                  <p className={"mb-2"}>Vestibulum id ligula porta felis euismod semper eget lacinia odio sem nec elit.</p>
                  <p className={"mb-0"}>Donec id elit non mi porta gravida at eget metus.</p>
                </dd>
                <dt className={"col-sm-3"}>Malesuada porta</dt>
                <dd className={"col-sm-9"}>Etiam porta sem malesuada magna mollis euismod.</dd>
                <dt className={"col-sm-3 text-truncate"}>Long truncated term is truncated</dt>
                <dd className={"col-sm-9"}>Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.</dd>
                <dt className={"col-sm-3"}>Nesting</dt>
                <dd className={"col-sm-9"}>
                  <dl className={"row mb-0"}>
                    <dt className={"col-sm-4"}>Nested definition list</dt>
                    <dd className={"col-sm-8"}>Aenean posuere, tortor sed cursus feugiat nunc augue.</dd>
                  </dl>
                </dd>
              </dl>
            </div>
            <div className={"tab-pane fade"} id={"html11"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Description list alignment -->\n<dl class=\"row\">\n  <dt class=\"col-sm-3\">Description lists&nbsp;</dt>\n  <dd class=\"col-sm-9\">A description list is perfect for defining terms.</dd>\n  <dt class=\"col-sm-3\">Euismod</dt>\n  <dd class=\"col-sm-9\">\n    <p class=\"mb-2\">Vestibulum id ligula porta felis euismod semper eget lacinia odio sem nec elit.</p>\n    <p class=\"mb-0\">Donec id elit non mi porta gravida at eget metus.</p>\n  </dd>\n  <dt class=\"col-sm-3\">Malesuada porta</dt>\n  <dd class=\"col-sm-9\">Etiam porta sem malesuada magna mollis euismod.</dd>\n  <dt class=\"col-sm-3 text-truncate\">Long truncated term is truncated</dt>\n  <dd class=\"col-sm-9\">Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.</dd>\n  <dt class=\"col-sm-3\">Nesting</dt>\n  <dd class=\"col-sm-9\">\n    <dl class=\"row\">\n      <dt class=\"col-sm-4\">Nested definition list</dt>\n      <dd class=\"col-sm-8\">Aenean posuere, tortor sed cursus feugiat nunc augue.</dd>\n    </dl>\n  </dd>\n</dl>"}</code></pre>
            </div>
          </div>
        </section>

      </div>
    </main>


    {/* Jump to anchor navigation */}
    <aside className={"side-nav side-nav-end d-none d-xxl-block position-fixed top-0 end-0 vh-100 py-5"} style={{ "width": "20rem" }}>
      <h3 className={"fs-lg mt-5 pt-5"}>Jump to</h3>
      <ul className={"nav"} id={"jumpToNav"}>
        <li className={"nav-item"}>
          <a href={"#type-headings"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Headings</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-displays"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Display headings</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-body-text"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Body text sizes</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-inline"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Inline text elements</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-abbreviations"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Abbreviations</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-blockquote"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Blockquote</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-lists"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Lists: Unordered and ordered</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-lists-unstyled"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Lists: Unstyled</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-lists-inline"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Lists: Inline</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-description-list"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Description list basic example</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#type-description-list-align"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Description list alignment</a>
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
