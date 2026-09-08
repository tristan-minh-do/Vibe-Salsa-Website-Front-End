import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/parallax.html. Original HTML was not modified. */
export default function Parallax(): JSX.Element {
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
                <a href={"parallax.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Parallax</a>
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
            <h1 className={"pb-1"}>Parallax</h1>
            <p className={"text-muted fs-lg mb-2"}>Silicon supports 2 types of parallax effect: on page scrolling and cursor position.</p>
          </div>
          <span className={"badge bg-warning mb-2"}>Silicon component</span>
        </div>


        {/* Info alert */}
        <div className={"alert alert-info mt-5 mb-n1 mb-lg-0"} role={"alert"}>
          <div className={"d-flex"}>
            <i className={"bx bx-info-circle lead me-2 me-sm-3"}></i>
            <div className={"text-break"}>
              <p className={"mb-2"}>In your document make sure to link to:</p>
              <ul className={"mb-2 list-unstyled"}>
                <li><strong>assets/vendor/jarallax/dist/jarallax.min.js</strong> - for background image parallax</li>
                <li><strong>assets/vendor/rellax/rellax.min.js</strong> - for element parallax</li>
                <li><strong>assets/vendor/parallax-js/dist/parallax.min.js</strong> - for cursor position parallax</li>
                <li><strong>assets/vendor/vanilla-tilt/dist/vanilla-tilt.min.js</strong> - for 3D tilt effect</li>
              </ul>
              <p className={"mb-0"}>Use this page as a reference.</p>
            </div>
          </div>
        </div>


        {/* Background image */}
        <section id={"parallax-background"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Background image</h2>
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
              <div className={"pb-4 mx-auto"} style={{ "maxWidth": "38rem" }}>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. <span className={"d-none d-md-inline"}>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat.</span></p>
              </div>
              <div className={"jarallax bg-dark py-5"} data-jarallax={""} data-speed={"0.5"}>
                <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"}></span>
                <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/landing/software-agency-1/case-study01.jpg)" }}></div>
                <div className={"position-relative text-center zindex-5 py-sm-5"}>
                  <div className={"py-lg-5 px-3"}>
                    <h2 className={"h1 my-5 text-light text-shadow"}>Parallax backgound image</h2>
                  </div>
                </div>
              </div>
              <div className={"pt-5 mx-auto"} style={{ "maxWidth": "38rem" }}>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. <span className={"d-none d-md-inline"}>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat.</span></p>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Background image parallax -->\n<div class=\"jarallax bg-dark py-5\" data-jarallax data-speed=\"0.5\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50\"></span>\n  <div class=\"jarallax-img\" style=\"background-image: url(assets/img/landing/software-agency-1/case-study01.jpg);\"></div>\n  <div class=\"position-relative text-center zindex-5 py-sm-5\">\n    <div class=\"py-lg-5 px-3\">\n      <h2 class=\"h1 my-5 text-light text-shadow\">Parallax backgound image</h2>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Element parallax */}
        <section id={"parallax-element"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Element parallax</h2>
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
              <div className={"d-flex justify-content-center py-5"}>
                <div className={"rellax display-1 text-primary px-1"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"}>S</div>
                <div className={"rellax display-1 text-success px-1"} data-rellax-percentage={"0.5"} data-rellax-speed={"1"}>I</div>
                <div className={"rellax display-1 text-warning px-1"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.75"}>L</div>
                <div className={"rellax display-1 text-info px-1"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.75"}>I</div>
                <div className={"rellax display-1 text-danger px-1"} data-rellax-percentage={"0.5"} data-rellax-speed={"-1.5"}>C</div>
                <div className={"rellax display-1 text-success px-1"} data-rellax-percentage={"0.5"} data-rellax-speed={"1.25"}>O</div>
                <div className={"rellax display-1 text-primary px-1"} data-rellax-percentage={"0.5"} data-rellax-speed={"-1"}>N</div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Element parallax -->\n<div class=\"d-flex justify-content-center\">\n  <div class=\"rellax display-1 text-primary px-1\" data-rellax-percentage=\"0.5\" data-rellax-speed=\"-0.5\">S</div>\n  <div class=\"rellax display-1 text-success px-1\" data-rellax-percentage=\"0.5\" data-rellax-speed=\"1\">I</div>\n  <div class=\"rellax display-1 text-warning px-1\" data-rellax-percentage=\"0.5\" data-rellax-speed=\"-0.75\">L</div>\n  <div class=\"rellax display-1 text-info px-1\" data-rellax-percentage=\"0.5\" data-rellax-speed=\"0.75\">I</div>\n  <div class=\"rellax display-1 text-danger px-1\" data-rellax-percentage=\"0.5\" data-rellax-speed=\"-1.5\">C</div>\n  <div class=\"rellax display-1 text-success px-1\" data-rellax-percentage=\"0.5\" data-rellax-speed=\"1.25\">O</div>\n  <div class=\"rellax display-1 text-primary px-1\" data-rellax-percentage=\"0.5\" data-rellax-speed=\"-1\">N</div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Cursor position parallax */}
        <section id={"parallax-cursor"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Cursor position parallax</h2>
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
              <div className={"position-relative py-5 px-3"}>
                <div className={"position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-10"}></div>
                <div className={"position-relative d-flex justify-content-center zindex-5 py-md-4"}>
                  <div className={"parallax"} style={{ "maxWidth": "648px" }}>
                    <div className={"parallax-layer"} data-depth={"0.1"}>
                      <img src={"/assets/img/landing/online-courses/hero/layer01.png"} alt={"Layer"} />
                    </div>
                    <div className={"parallax-layer"} data-depth={"0.13"}>
                      <img src={"/assets/img/landing/online-courses/hero/layer02.png"} alt={"Layer"} />
                    </div>
                    <div className={"parallax-layer zindex-5"} data-depth={"-0.12"}>
                      <img src={"/assets/img/landing/online-courses/hero/layer03.png"} alt={"Layer"} />
                    </div>
                    <div className={"parallax-layer zindex-3"} data-depth={"0.27"}>
                      <img src={"/assets/img/landing/online-courses/hero/layer04.png"} alt={"Layer"} />
                    </div>
                    <div className={"parallax-layer zindex-1"} data-depth={"-0.18"}>
                      <img src={"/assets/img/landing/online-courses/hero/layer05.png"} alt={"Layer"} />
                    </div>
                    <div className={"parallax-layer zindex-1"} data-depth={"0.1"}>
                      <img src={"/assets/img/landing/online-courses/hero/layer06.png"} alt={"Layer"} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Cursor position parallax -->\n<div class=\"parallax\" style=\"max-width: 648px;\">\n  <div class=\"parallax-layer\" data-depth=\"0.1\">\n    <img src=\"assets/img/landing/online-courses/hero/layer01.png\" alt=\"Layer\">\n  </div>\n  <div class=\"parallax-layer\" data-depth=\"0.13\">\n    <img src=\"assets/img/landing/online-courses/hero/layer02.png\" alt=\"Layer\">\n  </div>\n  <div class=\"parallax-layer zindex-5\" data-depth=\"-0.12\">\n    <img src=\"assets/img/landing/online-courses/hero/layer03.png\" alt=\"Layer\">\n  </div>\n  <div class=\"parallax-layer zindex-3\" data-depth=\"0.27\">\n    <img src=\"assets/img/landing/online-courses/hero/layer04.png\" alt=\"Layer\">\n  </div>\n  <div class=\"parallax-layer zindex-1\" data-depth=\"-0.18\">\n    <img src=\"assets/img/landing/online-courses/hero/layer05.png\" alt=\"Layer\">\n  </div>\n  <div class=\"parallax-layer zindex-1\" data-depth=\"0.1\">\n    <img src=\"assets/img/landing/online-courses/hero/layer06.png\" alt=\"Layer\">\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* 3D tilt effect */}
        <section id={"parallax-tilt"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>3D tilt effect</h2>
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
              <div className={"tilt-3d position-relative bg-gradient-primary ratio ratio-4x3 mx-auto"} data-tilt={""} data-tilt-glare={""} data-tilt-max-glare={"0.4"} style={{ "maxWidth": "500px" }}>
                <div className={"tilt-3d-inner d-flex flex-column align-items-center justify-content-center position-absolute top-0 start-0 w-100 h-100 text-center p-3"}>
                  <h4 className={"text-light text-shadow mb-0"}>Hover and move your mouse</h4>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- 3D tilt effect -->\n<div class=\"tilt-3d position-relative bg-gradient-primary ratio ratio-4x3 mx-auto\" data-tilt data-tilt-glare data-tilt-max-glare=\"0.4\" style=\"max-width: 500px;\">\n  <div class=\"tilt-3d-inner d-flex flex-column align-items-center justify-content-center position-absolute top-0 start-0 w-100 h-100 text-center p-3\">\n    <h4 class=\"text-light text-shadow mb-0\">Hover and move your mouse</h4>\n  </div>\n</div>"}</code></pre>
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
          <a href={"#parallax-background"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Background image</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#parallax-element"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Element parallax</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#parallax-cursor"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Cursor position parallax</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#parallax-tilt"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>3D tilt effect</a>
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
