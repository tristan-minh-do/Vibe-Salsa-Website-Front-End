import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/blog-components.html. Original HTML was not modified. */
export default function BlogComponents(): JSX.Element {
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
                <a href={"blog-components.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Blog components</a>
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
            <h1 className={"pb-1"}>Blog components</h1>
            <p className={"text-muted fs-lg mb-2"}>Components that are related to the blog / news section of the website.</p>
          </div>
          <span className={"badge bg-warning mb-2"}>Silicon component</span>
        </div>
        

        {/* Post preview card: Vertical (grid) */}
        <section id={"blog-card-vertical"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Post preview card: Vertical (grid)</h2>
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
              <article className={"card h-100 border-0 shadow-sm"} style={{ "maxWidth": "26rem" }}>
                <div className={"position-relative"}>
                  <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                  <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                    <i className={"bx bx-bookmark"}></i>
                  </a>
                  <img src={"/assets/img/blog/01.jpg"} className={"card-img-top"} alt={"Image"} />
                </div>
                <div className={"card-body pb-4"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Web design</a>
                    <span className={"fs-sm text-muted"}>May 19, 2023</span>
                  </div>
                  <h3 className={"h5 mb-0"}>
                    <a href={"#"}>5 Bad Landing Page Examples & How We Would Fix Them</a>
                  </h3>
                </div>
                <div className={"card-footer py-4"}>
                  <a href={"#"} className={"d-flex align-items-center fw-bold text-dark text-decoration-none"}>
                    <img src={"/assets/img/avatar/02.jpg"} className={"rounded-circle me-3"} width={48} alt={"Avatar"} />
                    Ralph Edwards
                  </a>
                </div>
              </article>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Post preview card: Vertical layout -->\n<article class=\"card h-100 border-0 shadow-sm\">\n  <div class=\"position-relative\">\n    <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100\" aria-label=\"Read more\"></a>\n    <a href=\"#\" class=\"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n      <i class=\"bx bx-bookmark\"></i>\n    </a>\n    <img src=\"assets/img/blog/01.jpg\" class=\"card-img-top\" alt=\"Image\">\n  </div>\n  <div class=\"card-body pb-4\">\n    <div class=\"d-flex align-items-center justify-content-between mb-3\">\n      <a href=\"#\" class=\"badge fs-sm text-nav bg-secondary text-decoration-none\">Web design</a>\n      <span class=\"fs-sm text-muted\">May 19, 2023</span>\n    </div>\n    <h3 class=\"h5 mb-0\">\n      <a href=\"#\">5 Bad Landing Page Examples &amp; How We Would Fix Them</a>\n    </h3>\n  </div>\n  <div class=\"card-footer py-4\">\n    <a href=\"#\" class=\"d-flex align-items-center fw-bold text-dark text-decoration-none\">\n      <img src=\"assets/img/avatar/02.jpg\" class=\"rounded-circle me-3\" width=\"48\" alt=\"Avatar\">\n      Ralph Edwards\n    </a>\n  </div>\n</article>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Post preview card: Horizontal (list) */}
        <section id={"blog-card-horizontal"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Post preview card: Horizontal (list)</h2>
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
              <article className={"card border-0 shadow-sm overflow-hidden"}>
                <div className={"row g-0"}>
                  <div className={"col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/blog/09.jpg)", "minHeight": "15rem" }}>
                    <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                    <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                  </div>
                  <div className={"col-sm-8"}>
                    <div className={"card-body"}>
                      <div className={"d-flex align-items-center mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Strategy</a>
                        <span className={"fs-sm text-muted border-start ps-3 ms-3"}>May 19, 2023</span>
                      </div>
                      <h3 className={"h4"}>
                        <a href={"#"}>This Long-Awaited Technology May Finally Change the World</a>
                      </h3>
                      <p>Sapien, nulla placerat in at. Vitae tincidunt quam ornare massa porttitor. Neque a vitae feugiat in sit habitant integer. Cursus et at pulvinar sed neque vitae. Aliquam vitae hac phasellus.</p>
                      <hr className={"my-4"} />
                      <div className={"d-flex align-items-center justify-content-between"}>
                        <a href={"#"} className={"d-flex align-items-center fw-bold text-dark text-decoration-none me-3"}>
                          <img src={"/assets/img/avatar/03.jpg"} className={"rounded-circle me-3"} width={48} alt={"Avatar"} />
                          Esther Howard
                        </a>
                        <div className={"d-flex align-items-center text-muted"}>
                          <div className={"d-flex align-items-center me-3"}>
                            <i className={"bx bx-like fs-lg me-1"}></i>
                            <span className={"fs-sm"}>8</span>
                          </div>
                          <div className={"d-flex align-items-center me-3"}>
                            <i className={"bx bx-comment fs-lg me-1"}></i>
                            <span className={"fs-sm"}>7</span>
                          </div>
                          <div className={"d-flex align-items-center"}>
                            <i className={"bx bx-share-alt fs-lg me-1"}></i>
                            <span className={"fs-sm"}>4</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Post preview card: Horizontal layout -->\n<article class=\"card border-0 shadow-sm overflow-hidden\">\n  <div class=\"row g-0\">\n    <div class=\"col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover\" style=\"background-image: url(assets/img/blog/09.jpg); min-height: 15rem;\">\n      <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100\" aria-label=\"Read more\"></a>\n      <a href=\"#\" class=\"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n        <i class=\"bx bx-bookmark\"></i>\n      </a>\n    </div>\n    <div class=\"col-sm-8\">\n      <div class=\"card-body\">\n        <div class=\"d-flex align-items-center mb-3\">\n          <a href=\"#\" class=\"badge fs-sm text-nav bg-secondary text-decoration-none\">Strategy</a>\n          <span class=\"fs-sm text-muted border-start ps-3 ms-3\">May 19, 2023</span>\n        </div>\n        <h3 class=\"h4\">\n          <a href=\"#\">This Long-Awaited Technology May Finally Change the World</a>\n        </h3>\n        <p>Sapien, nulla placerat in at. Vitae tincidunt quam ornare massa porttitor. Neque a vitae feugiat in sit habitant integer. Cursus et at pulvinar sed neque vitae. Aliquam vitae hac phasellus.</p>\n        <hr class=\"my-4\">\n        <div class=\"d-flex align-items-center justify-content-between\">\n          <a href=\"#\" class=\"d-flex align-items-center fw-bold text-dark text-decoration-none me-3\">\n            <img src=\"assets/img/avatar/03.jpg\" class=\"rounded-circle me-3\" width=\"48\" alt=\"Avatar\">\n            Esther Howard\n          </a>\n          <div class=\"d-flex align-items-center text-muted\">\n            <div class=\"d-flex align-items-center me-3\">\n              <i class=\"bx bx-like fs-lg me-1\"></i>\n              <span class=\"fs-sm\">8</span>\n            </div>\n            <div class=\"d-flex align-items-center me-3\">\n              <i class=\"bx bx-comment fs-lg me-1\"></i>\n              <span class=\"fs-sm\">7</span>\n            </div>\n            <div class=\"d-flex align-items-center\">\n              <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n              <span class=\"fs-sm\">4</span>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n</article>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Alt post preview card: Vertical (grid) */}
        <section id={"blog-card-vertical-alt"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Alt post preview card: Vertical (grid)</h2>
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
              <div className={"d-md-flex align-items-start"}>
                <article className={"card border-0 bg-transparent mb-5 mb-md-0 pe-md-3 me-md-4"} style={{ "maxWidth": "27rem" }}>
                  <div className={"position-relative overflow-hidden rounded-3"}>
                    <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                    <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                    <img src={"/assets/img/blog/05.jpg"} alt={"Image"} />
                  </div>
                  <div className={"card-body px-0 pb-0"}>
                    <a href={"#"} className={"badge fs-sm text-white bg-info shadow-info text-decoration-none mb-3"}>Marketing</a>
                    <h3 className={"h4"}>
                      <a href={"#"}>Inclusive Marketing: Why and How Does it Work?</a>
                    </h3>
                    <p className={"mb-4"}>Nunc aliquet scelerisque pellentesque imperdiet tortor elit, dictum. Tristique odio at dignissim viverra aliquet eleifend erat. Tellus, at arcu, egestas praesent.</p>
                    <div className={"d-flex align-items-center text-muted"}>
                      <div className={"fs-sm border-end pe-3 me-3"}>Oct 9, 2023</div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-like fs-lg me-1"}></i>
                        <span className={"fs-sm"}>5</span>
                      </div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-comment fs-lg me-1"}></i>
                        <span className={"fs-sm"}>0</span>
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-share-alt fs-lg me-1"}></i>
                        <span className={"fs-sm"}>2</span>
                      </div>
                    </div>
                  </div>
                </article>
                <article className={"card w-100"} style={{ "maxWidth": "26rem" }}>
                  <div className={"card-body"}>
                    <div className={"d-flex justify-content-between mb-3"}>
                      <a href={"#"} className={"badge fs-sm text-white bg-success shadow-success text-decoration-none"}>Gadgets</a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                    </div>
                    <h3 className={"h4"}>
                      <a href={"#"}>A Study on Smartwatch Design Qualities and People's Preferences</a>
                    </h3>
                    <p className={"mb-4"}>Dignissim varius vehicula sagittis, cursus purus, congue. Tempor aliquam ut ridiculus dolor nibh felis. Feugiat in ut neque pellentesque. Urna adipiscing sodales pretium, pretium ornare enim lacus, ultrices amet. Enim in facilisis sit scelerisque sit.</p>
                    <div className={"d-flex align-items-center text-muted"}>
                      <div className={"fs-sm border-end pe-3 me-3"}>Sep 3, 2023</div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-like fs-lg me-1"}></i>
                        <span className={"fs-sm"}>8</span>
                      </div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-comment fs-lg me-1"}></i>
                        <span className={"fs-sm"}>7</span>
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-share-alt fs-lg me-1"}></i>
                        <span className={"fs-sm"}>4</span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Alternative post preview card: Vertical layout -->\n<article class=\"card border-0 bg-transparent\">\n  <div class=\"position-relative overflow-hidden rounded-3\">\n    <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100\" aria-label=\"Read more\"></a>\n    <a href=\"#\" class=\"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n      <i class=\"bx bx-bookmark\"></i>\n    </a>\n    <img src=\"assets/img/blog/05.jpg\" alt=\"Image\">\n  </div>\n  <div class=\"card-body px-0\">\n    <a href=\"#\" class=\"badge fs-sm text-white bg-info shadow-info text-decoration-none mb-3\">Marketing</a>\n    <h3 class=\"h4\">\n      <a href=\"#\">Inclusive Marketing: Why and How Does it Work?</a>\n    </h3>\n    <p class=\"mb-4\">Nunc aliquet scelerisque pellentesque imperdiet tortor elit, dictum. Tristique odio at dignissim viverra aliquet eleifend erat. Tellus, at arcu, egestas praesent.</p>\n    <div class=\"d-flex align-items-center text-muted\">\n      <div class=\"fs-sm border-end pe-3 me-3\">Oct 9, 2023</div>\n\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-like fs-lg me-1\"></i>\n        <span class=\"fs-sm\">8</span>\n      </div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-comment fs-lg me-1\"></i>\n        <span class=\"fs-sm\">7</span>\n      </div>\n      <div class=\"d-flex align-items-center\">\n        <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n        <span class=\"fs-sm\">4</span>\n      </div>\n    </div>\n  </div>\n</article>\n  \n<!-- Without image -->\n<article class=\"card\">\n  <div class=\"card-body\">\n    <div class=\"d-flex justify-content-between mb-3\">\n      <a href=\"#\" class=\"badge fs-sm text-white bg-success shadow-success text-decoration-none\">Gadgets</a>\n      <a href=\"#\" class=\"btn btn-icon btn-secondary btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n        <i class=\"bx bx-bookmark\"></i>\n      </a>\n    </div>\n    <h3 class=\"h4\">\n      <a href=\"#\">A Study on Smartwatch Design Qualities and People’s Preferences</a>\n    </h3>\n    <p class=\"mb-4\">Dignissim varius vehicula sagittis, cursus purus, congue. Tempor aliquam ut ridiculus dolor nibh felis. Feugiat in ut neque pellentesque. Urna adipiscing sodales pretium, pretium ornare enim lacus, ultrices amet. Enim in facilisis sit scelerisque sit.</p>\n    <div class=\"d-flex align-items-center text-muted\">\n      <div class=\"fs-sm border-end pe-3 me-3\">Sep 3, 2023</div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-like fs-lg me-1\"></i>\n        <span class=\"fs-sm\">8</span>\n      </div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-comment fs-lg me-1\"></i>\n        <span class=\"fs-sm\">7</span>\n      </div>\n      <div class=\"d-flex align-items-center\">\n        <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n        <span class=\"fs-sm\">4</span>\n      </div>\n    </div>\n  </div>\n</article>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Alt post preview card: Horizontal (list) */}
        <section id={"blog-card-horizontal-alt"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Alt post preview card: Horizontal (list)</h2>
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
              <article className={"card border-0 bg-transparent pb-3 mb-4"} style={{ "maxWidth": "58rem" }}>
                <div className={"row g-0"}>
                  <div className={"col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover rounded-3"} style={{ "backgroundImage": "url(/assets/img/blog/02.jpg)", "minHeight": "15rem" }}>
                    <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                    <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                  </div>
                  <div className={"col-sm-7"}>
                    <div className={"card-body px-0 pt-sm-0 ps-sm-4 pb-0 pb-sm-4"}>
                      <a href={"#"} className={"badge fs-sm text-white bg-warning shadow-warning text-decoration-none mb-3"}>Web design</a>
                      <h3 className={"h4"}>
                        <a href={"#"}>Why UX Design Matters and How it Affects Ranking</a>
                      </h3>
                      <p className={"mb-4"}>In mauris porttitor tincidunt mauris massa sit lorem sed scelerisque. Fringilla pharetra vel massa enim sollicitudin cras. At pulvinar eget sociis adipiscing eget donec ultricies nibh tristique.</p>
                      <div className={"d-flex align-items-center text-muted"}>
                        <div className={"fs-sm border-end pe-3 me-3"}>Aug 17, 2023</div>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-like fs-lg me-1"}></i>
                          <span className={"fs-sm"}>6</span>
                        </div>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-comment fs-lg me-1"}></i>
                          <span className={"fs-sm"}>2</span>
                        </div>
                        <div className={"d-flex align-items-center"}>
                          <i className={"bx bx-share-alt fs-lg me-1"}></i>
                          <span className={"fs-sm"}>9</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              <article className={"card"} style={{ "maxWidth": "58rem" }}>
                <div className={"card-body"}>
                  <div className={"d-flex justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-white bg-danger shadow-danger text-decoration-none"}>Technology</a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"#"}>This Week in Search: New Limits and Exciting Features</a>
                  </h3>
                  <p className={"mb-4"}>Sed parturient in faucibus porttitor morbi rutrum in. Amet fermentum, scelerisque suspendisse nisi faucibus quis lacus. Convallis eget pretium leo, egestas nisl, congue quam et ultrices. Pharetra, elementum pulvinar massa mattis sapien, sit. Id sollicitudin viverra morbi vitae ac tempor bibendum pulvinar vel. Integer non mattis ultrices est morbi ullamcorper scelerisque hac mi. Id semper ut dui sit magna.</p>
                  <div className={"d-flex align-items-center text-muted"}>
                    <div className={"fs-sm border-end pe-3 me-3"}>Sep 15, 2023</div>
                    <div className={"d-flex align-items-center me-3"}>
                      <i className={"bx bx-like fs-lg me-1"}></i>
                      <span className={"fs-sm"}>4</span>
                    </div>
                    <div className={"d-flex align-items-center me-3"}>
                      <i className={"bx bx-comment fs-lg me-1"}></i>
                      <span className={"fs-sm"}>6</span>
                    </div>
                    <div className={"d-flex align-items-center"}>
                      <i className={"bx bx-share-alt fs-lg me-1"}></i>
                      <span className={"fs-sm"}>0</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Alternative post preview card: Horizontal layout -->\n<article class=\"card border-0 bg-transparent\">\n  <div class=\"row g-0\">\n    <div class=\"col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover rounded-3\" style=\"background-image: url(assets/img/blog/02.jpg); min-height: 15rem;\">\n      <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100\" aria-label=\"Read more\"></a>\n      <a href=\"#\" class=\"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n        <i class=\"bx bx-bookmark\"></i>\n      </a>\n    </div>\n    <div class=\"col-sm-8\">\n      <div class=\"card-body px-0 pt-sm-0 ps-sm-4 pb-0 pb-sm-4\">\n        <a href=\"#\" class=\"badge fs-sm text-white bg-warning shadow-warning text-decoration-none mb-3\">Web design</a>\n        <h3 class=\"h4\">\n          <a href=\"#\">Why UX Design Matters and How it Affects Ranking</a>\n        </h3>\n        <p class=\"mb-4\">Nunc, enim donec venenatis quis amet, magna vulputate rhoncus. Interdum lacus, nam elementum, cursus felis cras eros vel tincidunt. Felis nunc rhoncus quis curabitur facilisi. Odio cursus in vel et pretium. Ornare interdum in cras nibh lectus fusce. Neque, donec nunc, tellus, bibendum. Id euismod urna diam dolor lobortis consectetu.</p>\n        <div class=\"d-flex align-items-center text-muted\">\n          <div class=\"fs-sm border-end pe-3 me-3\">Aug 17, 2023</div>\n          <div class=\"d-flex align-items-center me-3\">\n            <i class=\"bx bx-like fs-lg me-1\"></i>\n            <span class=\"fs-sm\">6</span>\n          </div>\n          <div class=\"d-flex align-items-center me-3\">\n            <i class=\"bx bx-comment fs-lg me-1\"></i>\n            <span class=\"fs-sm\">2</span>\n          </div>\n          <div class=\"d-flex align-items-center\">\n            <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n            <span class=\"fs-sm\">9</span>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n</article>\n  \n<!-- Without image -->\n<article class=\"card\">\n  <div class=\"card-body\">\n    <div class=\"d-flex justify-content-between mb-3\">\n      <a href=\"#\" class=\"badge fs-sm text-white bg-danger shadow-danger text-decoration-none\">Technology</a>\n      <a href=\"#\" class=\"btn btn-icon btn-secondary btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Read later\" aria-label=\"Read later\">\n        <i class=\"bx bx-bookmark\"></i>\n      </a>\n    </div>\n    <h3 class=\"h4\">\n      <a href=\"#\">This Week in Search: New Limits and Exciting Features</a>\n    </h3>\n    <p class=\"mb-4\">Sed parturient in faucibus porttitor morbi rutrum in. Amet fermentum, scelerisque suspendisse nisi faucibus quis lacus. Convallis eget pretium leo, egestas nisl, congue quam et ultrices. Pharetra, elementum pulvinar massa mattis sapien, sit. Id sollicitudin viverra morbi vitae ac tempor bibendum pulvinar vel. Integer non mattis ultrices est morbi ullamcorper scelerisque hac mi. Id semper ut dui sit magna.</p>\n    <div class=\"d-flex align-items-center text-muted\">\n      <div class=\"fs-sm border-end pe-3 me-3\">Sep 15, 2023</div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-like fs-lg me-1\"></i>\n        <span class=\"fs-sm\">4</span>\n      </div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-comment fs-lg me-1\"></i>\n        <span class=\"fs-sm\">6</span>\n      </div>\n      <div class=\"d-flex align-items-center\">\n        <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n        <span class=\"fs-sm\">0</span>\n      </div>\n    </div>\n  </div>\n</article>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Color background on hover */}
        <section id={"blog-card-hover-bg"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Color background on hover</h2>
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
              <article className={"card border-0 shadow-sm card-hover-primary"} style={{ "maxWidth": "26rem" }}>
                <div className={"card-body pb-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Software</a>
                    <span className={"fs-sm text-muted"}>May 24, 2023</span>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"#"} className={"stretched-link"}>What the Software Stock Slump Means for the Market</a>
                  </h3>
                  <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>
                </div>
                <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                  <div className={"fs-sm border-end pe-3 me-3"}>Sep 15, 2023</div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>4</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>6</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>0</span>
                  </div>
                </div>
              </article>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Color background on hover -->\n<article class=\"card border-0 shadow-sm card-hover-primary\">\n  <div class=\"card-body pb-0\">\n    <div class=\"d-flex align-items-center justify-content-between mb-3\">\n      <a href=\"#\" class=\"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2\">Software</a>\n      <span class=\"fs-sm text-muted\">May 24, 2023</span>\n    </div>\n    <h3 class=\"h4\">\n      <a href=\"#\" class=\"stretched-link\">What the Software Stock Slump Means for the Market</a>\n    </h3>\n    <p class=\"mb-0\">Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>\n  </div>\n  <div class=\"card-footer d-flex align-items-center py-4 text-muted border-top-0\">\n    <div class=\"fs-sm border-end pe-3 me-3\">Sep 15, 2023</div>\n    <div class=\"d-flex align-items-center me-3\">\n      <i class=\"bx bx-like fs-lg me-1\"></i>\n      <span class=\"fs-sm\">4</span>\n    </div>\n    <div class=\"d-flex align-items-center me-3\">\n      <i class=\"bx bx-comment fs-lg me-1\"></i>\n      <span class=\"fs-sm\">6</span>\n    </div>\n    <div class=\"d-flex align-items-center\">\n      <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n      <span class=\"fs-sm\">0</span>\n    </div>\n  </div>\n</article>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Podcast preview card */}
        <section id={"blog-podcast"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Podcast preview card</h2>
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
              <article style={{ "maxWidth": "306px" }}>
                <div className={"d-block position-relative rounded-3 mb-3"}>
                  <a href={"#"} className={"btn btn-icon btn-light bg-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Listen later"} aria-label={"Listen later"}>
                    <i className={"bx bx-bookmark"}></i>
                  </a>
                  <img src={"/assets/img/avatar/06.jpg"} className={"position-absolute top-0 start-0 rounded-circle zindex-2 mt-3 ms-3"} width={48} alt={"Avatar"} />
                  <span className={"badge bg-dark position-absolute bottom-0 end-0 zindex-2 mb-3 me-3"}>1:53:19</span>
                  <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"} aria-label={"Listen podcast"}></a>
                  <img src={"/assets/img/blog/podcasts/01.jpg"} className={"rounded-3"} alt={"Image"} />
                </div>
                <div className={"d-flex align-items-center mb-2"}>
                  <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Startups</a>
                  <span className={"fs-sm text-muted border-start ps-3 ms-3"}>10 hours ago</span>
                </div>
                <h3 className={"h5"}>
                  <a href={"#"}>How to Choose a Fantastic SEO Agency</a>
                </h3>
                <div className={"d-flex align-items-center text-muted"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>18</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>9</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>5</span>
                  </div>
                </div>
                <a href={"#"} className={"btn btn-link px-0 mt-3"}>
                  <i className={"bx bx-play-circle fs-lg me-2"}></i>
                  Listen now
                </a>
              </article>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Podcast preview card -->\n<article>\n  <div class=\"d-block position-relative rounded-3 mb-3\">\n    <a href=\"#\" class=\"btn btn-icon btn-light bg-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3\" data-bs-toggle=\"tooltip\" data-bs-placement=\"left\" title=\"Listen later\" aria-label=\"Listen later\">\n      <i class=\"bx bx-bookmark\"></i>\n    </a>\n    <img src=\"assets/img/avatar/06.jpg\" class=\"position-absolute top-0 start-0 rounded-circle zindex-2 mt-3 ms-3\" width=\"48\" alt=\"Avatar\">\n    <span class=\"badge bg-dark position-absolute bottom-0 end-0 zindex-2 mb-3 me-3\">1:53:19</span>\n    <a href=\"#\" class=\"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3\" aria-label=\"Listen podcast\"></a>\n    <img src=\"assets/img/blog/podcasts/01.jpg\" class=\"rounded-3\" alt=\"Image\">\n  </div>\n  <div class=\"d-flex align-items-center mb-2\">\n    <a href=\"#\" class=\"badge fs-sm text-nav bg-secondary text-decoration-none\">Startups</a>\n    <span class=\"fs-sm text-muted border-start ps-3 ms-3\">10 hours ago</span>\n  </div>\n  <h3 class=\"h5\">\n    <a href=\"#\">How to Choose a Fantastic SEO Agency</a>\n  </h3>\n  <div class=\"d-flex align-items-center text-muted\">\n    <div class=\"d-flex align-items-center me-3\">\n      <i class=\"bx bx-like fs-lg me-1\"></i>\n      <span class=\"fs-sm\">18</span>\n    </div>\n    <div class=\"d-flex align-items-center me-3\">\n      <i class=\"bx bx-comment fs-lg me-1\"></i>\n      <span class=\"fs-sm\">9</span>\n    </div>\n    <div class=\"d-flex align-items-center\">\n      <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n      <span class=\"fs-sm\">5</span>\n    </div>\n  </div>\n  <a href=\"#\" class=\"btn btn-link px-0 mt-3\">\n    <i class=\"bx bx-play-circle fs-lg me-2\"></i>\n    Listen now\n  </a>\n</article>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Simple feed */}
        <section id={"blog-simple-feed"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Simple feed</h2>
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
              <ul className={"list-unstyled mb-0"}>
                <li className={"mb-4"}>
                  <h3 className={"h4 mb-2"}>
                    <a href={"#"}>5 Bad Landing Page Examples & How We Would Fix Them</a>
                  </h3>
                  <div className={"d-flex align-items-center text-muted pt-1"}>
                    <div className={"fs-sm border-end pe-3 me-3"}>12 hours ago</div>
                    <div className={"d-flex align-items-center me-3"}>
                      <i className={"bx bx-like fs-lg me-1"}></i>
                      <span className={"fs-sm"}>8</span>
                    </div>
                    <div className={"d-flex align-items-center me-3"}>
                      <i className={"bx bx-comment fs-lg me-1"}></i>
                      <span className={"fs-sm"}>4</span>
                    </div>
                    <div className={"d-flex align-items-center"}>
                      <i className={"bx bx-share-alt fs-lg me-1"}></i>
                      <span className={"fs-sm"}>2</span>
                    </div>
                  </div>
                </li>
                <li className={"mb-4"}>
                  <h3 className={"h4 mb-2"}>
                    <a href={"#"}>How Agile is Your Forecasting Process?</a>
                  </h3>
                  <div className={"d-flex align-items-center text-muted pt-1"}>
                    <div className={"fs-sm border-end pe-3 me-3"}>Oct 9, 2023</div>
                    <div className={"d-flex align-items-center me-3"}>
                      <i className={"bx bx-like fs-lg me-1"}></i>
                      <span className={"fs-sm"}>4</span>
                    </div>
                    <div className={"d-flex align-items-center me-3"}>
                      <i className={"bx bx-comment fs-lg me-1"}></i>
                      <span className={"fs-sm"}>1</span>
                    </div>
                    <div className={"d-flex align-items-center"}>
                      <i className={"bx bx-share-alt fs-lg me-1"}></i>
                      <span className={"fs-sm"}>0</span>
                    </div>
                  </div>
                </li>
                <li>
                  <h3 className={"h4 mb-2"}>
                    <a href={"#"}>Inclusive Marketing: Why and How Does it Work?</a>
                  </h3>
                  <div className={"d-flex align-items-center text-muted pt-1"}>
                    <div className={"fs-sm border-end pe-3 me-3"}>Sep 13, 2023</div>
                    <div className={"d-flex align-items-center me-3"}>
                      <i className={"bx bx-like fs-lg me-1"}></i>
                      <span className={"fs-sm"}>5</span>
                    </div>
                    <div className={"d-flex align-items-center me-3"}>
                      <i className={"bx bx-comment fs-lg me-1"}></i>
                      <span className={"fs-sm"}>2</span>
                    </div>
                    <div className={"d-flex align-items-center"}>
                      <i className={"bx bx-share-alt fs-lg me-1"}></i>
                      <span className={"fs-sm"}>4</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            <div className={"tab-pane fade"} id={"html7"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Simple feed example -->\n<ul class=\"list-unstyled mb-0\">\n\n  <!-- Item -->\n  <li class=\"mb-4\">\n    <h3 class=\"h4 mb-2\">\n      <a href=\"#\">5 Bad Landing Page Examples &amp; How We Would Fix Them</a>\n    </h3>\n    <div class=\"d-flex align-items-center text-muted pt-1\">\n      <div class=\"fs-sm border-end pe-3 me-3\">12 hours ago</div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-like fs-lg me-1\"></i>\n        <span class=\"fs-sm\">8</span>\n      </div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-comment fs-lg me-1\"></i>\n        <span class=\"fs-sm\">4</span>\n      </div>\n      <div class=\"d-flex align-items-center\">\n        <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n        <span class=\"fs-sm\">2</span>\n      </div>\n    </div>\n  </li>\n\n  <!-- Item -->\n  <li class=\"mb-4\">\n    <h3 class=\"h4 mb-2\">\n      <a href=\"#\">How Agile is Your Forecasting Process?</a>\n    </h3>\n    <div class=\"d-flex align-items-center text-muted pt-1\">\n      <div class=\"fs-sm border-end pe-3 me-3\">Oct 9, 2023</div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-like fs-lg me-1\"></i>\n        <span class=\"fs-sm\">4</span>\n      </div>\n      <div class=\"d-flex align-items-center me-3\">\n        <i class=\"bx bx-comment fs-lg me-1\"></i>\n        <span class=\"fs-sm\">1</span>\n      </div>\n      <div class=\"d-flex align-items-center\">\n        <i class=\"bx bx-share-alt fs-lg me-1\"></i>\n        <span class=\"fs-sm\">0</span>\n      </div>\n    </div>\n  </li>\n\n  <!-- Add as many items as you need -->\n  ...\n</ul>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Categories widget */}
        <section id={"blog-categories"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Categories widget</h2>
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
              <div className={"card card-body"} style={{ "maxWidth": "306px" }}>
                <h3 className={"h5"}>Categories</h3>
                <ul className={"nav flex-column fs-sm"}>
                  <li className={"nav-item mb-1"}>
                    <a href={"#"} className={"nav-link py-1 px-0 active"}>All topics <span className={"fw-normal opacity-60 ms-1"}>(48)</span></a>
                  </li>
                  <li className={"nav-item mb-1"}>
                    <a href={"#"} className={"nav-link py-1 px-0"}>Digital <span className={"fw-normal opacity-60 ms-1"}>(12)</span></a>
                  </li>
                  <li className={"nav-item mb-1"}>
                    <a href={"#"} className={"nav-link py-1 px-0"}>Marketing <span className={"fw-normal opacity-60 ms-1"}>(5)</span></a>
                  </li>
                  <li className={"nav-item mb-1"}>
                    <a href={"#"} className={"nav-link py-1 px-0"}>Startups <span className={"fw-normal opacity-60 ms-1"}>(10)</span></a>
                  </li>
                  <li className={"nav-item mb-1"}>
                    <a href={"#"} className={"nav-link py-1 px-0"}>Technology <span className={"fw-normal opacity-60 ms-1"}>(9)</span></a>
                  </li>
                  <li className={"nav-item mb-1"}>
                    <a href={"#"} className={"nav-link py-1 px-0"}>Business <span className={"fw-normal opacity-60 ms-1"}>(4)</span></a>
                  </li>
                  <li className={"nav-item"}>
                    <a href={"#"} className={"nav-link py-1 px-0"}>Processes & Tools <span className={"fw-normal opacity-60 ms-1"}>(3)</span></a>
                  </li>
                </ul>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html8"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- List of blog categories -->\n<div class=\"card card-body\">\n  <h3 class=\"h5\">Categories</h3>\n  <ul class=\"nav flex-column fs-sm\">\n    <li class=\"nav-item mb-1\">\n      <a href=\"#\" class=\"nav-link py-1 px-0 active\">All topics <span class=\"fw-normal opacity-60 ms-1\">(48)</span></a>\n    </li>\n    <li class=\"nav-item mb-1\">\n      <a href=\"#\" class=\"nav-link py-1 px-0\">Digital <span class=\"fw-normal opacity-60 ms-1\">(12)</span></a>\n    </li>\n    <li class=\"nav-item mb-1\">\n      <a href=\"#\" class=\"nav-link py-1 px-0\">Marketing <span class=\"fw-normal opacity-60 ms-1\">(5)</span></a>\n    </li>\n    <li class=\"nav-item mb-1\">\n      <a href=\"#\" class=\"nav-link py-1 px-0\">Startups <span class=\"fw-normal opacity-60 ms-1\">(10)</span></a>\n    </li>\n    <li class=\"nav-item mb-1\">\n      <a href=\"#\" class=\"nav-link py-1 px-0\">Technology <span class=\"fw-normal opacity-60 ms-1\">(9)</span></a>\n    </li>\n    <li class=\"nav-item mb-1\">\n      <a href=\"#\" class=\"nav-link py-1 px-0\">Business <span class=\"fw-normal opacity-60 ms-1\">(4)</span></a>\n    </li>\n    <li class=\"nav-item\">\n      <a href=\"#\" class=\"nav-link py-1 px-0\">Processes & Tools <span class=\"fw-normal opacity-60 ms-1\">(3)</span></a>\n    </li>\n  </ul>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Popular / recent posts widget */}
        <section id={"blog-recent-posts"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Popular / recent posts widget</h2>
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
              <div className={"card card-body border-0 position-relative"} style={{ "maxWidth": "306px" }}>
                <span className={"position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-10 rounded-3"}></span>
                <div className={"position-relative zindex-2"}>
                  <h3 className={"h5"}>Popular posts</h3>
                  <ul className={"list-unstyled mb-0"}>
                    <li className={"border-bottom pb-3 mb-3"}>
                      <h4 className={"h6 mb-2"}>
                        <a href={"#"}>5 Bad Landing Page Examples & How We Would Fix Them</a>
                      </h4>
                      <div className={"d-flex align-items-center text-muted pt-1"}>
                        <div className={"fs-xs border-end pe-3 me-3"}>12 hours ago</div>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-like fs-base me-1"}></i>
                          <span className={"fs-xs"}>8</span>
                        </div>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-comment fs-base me-1"}></i>
                          <span className={"fs-xs"}>4</span>
                        </div>
                        <div className={"d-flex align-items-center"}>
                          <i className={"bx bx-share-alt fs-base me-1"}></i>
                          <span className={"fs-xs"}>2</span>
                        </div>
                      </div>
                    </li>
                    <li className={"border-bottom pb-3 mb-3"}>
                      <h4 className={"h6 mb-2"}>
                        <a href={"#"}>How Agile is Your Forecasting Process?</a>
                      </h4>
                      <div className={"d-flex align-items-center text-muted pt-1"}>
                        <div className={"fs-xs border-end pe-3 me-3"}>Oct 9, 2023</div>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-like fs-base me-1"}></i>
                          <span className={"fs-xs"}>4</span>
                        </div>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-comment fs-base me-1"}></i>
                          <span className={"fs-xs"}>1</span>
                        </div>
                        <div className={"d-flex align-items-center"}>
                          <i className={"bx bx-share-alt fs-base me-1"}></i>
                          <span className={"fs-xs"}>0</span>
                        </div>
                      </div>
                    </li>
                    <li>
                      <h4 className={"h6 mb-2"}>
                        <a href={"#"}>Inclusive Marketing: Why and How Does it Work?</a>
                      </h4>
                      <div className={"d-flex align-items-center text-muted pt-1"}>
                        <div className={"fs-xs border-end pe-3 me-3"}>Sep 13, 2023</div>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-like fs-base me-1"}></i>
                          <span className={"fs-xs"}>5</span>
                        </div>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-comment fs-base me-1"}></i>
                          <span className={"fs-xs"}>2</span>
                        </div>
                        <div className={"d-flex align-items-center"}>
                          <i className={"bx bx-share-alt fs-base me-1"}></i>
                          <span className={"fs-xs"}>4</span>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html9"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Popular / recent posts widget -->\n<div class=\"card card-body border-0 position-relative\">\n  <span class=\"position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-10 rounded-3\"></span>\n  <div class=\"position-relative zindex-2\">\n    <h3 class=\"h5\">Popular posts</h3>\n    <ul class=\"list-unstyled mb-0\">\n      <li class=\"border-bottom pb-3 mb-3\">\n        <h4 class=\"h6 mb-2\">\n          <a href=\"#\">5 Bad Landing Page Examples &amp; How We Would Fix Them</a>\n        </h4>\n        <div class=\"d-flex align-items-center text-muted pt-1\">\n          <div class=\"fs-xs border-end pe-3 me-3\">12 hours ago</div>\n          <div class=\"d-flex align-items-center me-3\">\n            <i class=\"bx bx-like fs-base me-1\"></i>\n            <span class=\"fs-xs\">8</span>\n          </div>\n          <div class=\"d-flex align-items-center me-3\">\n            <i class=\"bx bx-comment fs-base me-1\"></i>\n            <span class=\"fs-xs\">4</span>\n          </div>\n          <div class=\"d-flex align-items-center\">\n            <i class=\"bx bx-share-alt fs-base me-1\"></i>\n            <span class=\"fs-xs\">2</span>\n          </div>\n        </div>\n      </li>\n      <li class=\"border-bottom pb-3 mb-3\">\n        <h4 class=\"h6 mb-2\">\n          <a href=\"#\">How Agile is Your Forecasting Process?</a>\n        </h4>\n        <div class=\"d-flex align-items-center text-muted pt-1\">\n          <div class=\"fs-xs border-end pe-3 me-3\">Oct 9, 2023</div>\n          <div class=\"d-flex align-items-center me-3\">\n            <i class=\"bx bx-like fs-base me-1\"></i>\n            <span class=\"fs-xs\">4</span>\n          </div>\n          <div class=\"d-flex align-items-center me-3\">\n            <i class=\"bx bx-comment fs-base me-1\"></i>\n            <span class=\"fs-xs\">1</span>\n          </div>\n          <div class=\"d-flex align-items-center\">\n            <i class=\"bx bx-share-alt fs-base me-1\"></i>\n            <span class=\"fs-xs\">0</span>\n          </div>\n        </div>\n      </li>\n      <li>\n        <h4 class=\"h6 mb-2\">\n          <a href=\"#\">Inclusive Marketing: Why and How Does it Work?</a>\n        </h4>\n        <div class=\"d-flex align-items-center text-muted pt-1\">\n          <div class=\"fs-xs border-end pe-3 me-3\">Sep 13, 2023</div>\n          <div class=\"d-flex align-items-center me-3\">\n            <i class=\"bx bx-like fs-base me-1\"></i>\n            <span class=\"fs-xs\">5</span>\n          </div>\n          <div class=\"d-flex align-items-center me-3\">\n            <i class=\"bx bx-comment fs-base me-1\"></i>\n            <span class=\"fs-xs\">2</span>\n          </div>\n          <div class=\"d-flex align-items-center\">\n            <i class=\"bx bx-share-alt fs-base me-1\"></i>\n            <span class=\"fs-xs\">4</span>\n          </div>\n        </div>\n      </li>\n    </ul>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Tags widget */}
        <section id={"blog-tags"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Tags widget</h2>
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
              <div className={"card card-body"} style={{ "maxWidth": "306px" }}>
                <h3 className={"h5"}>Tags</h3>
                <div className={"d-flex flex-wrap"}>
                  <a href={"#"} className={"btn btn-outline-secondary btn-sm px-3 my-1 me-2"}>#lifestyle</a>
                  <a href={"#"} className={"btn btn-outline-secondary btn-sm px-3 my-1 me-2"}>#ux</a>
                  <a href={"#"} className={"btn btn-outline-secondary btn-sm px-3 my-1 me-2"}>#tech</a>
                  <a href={"#"} className={"btn btn-outline-secondary btn-sm px-3 my-1 me-2"}>#user</a>
                  <a href={"#"} className={"btn btn-outline-secondary btn-sm px-3 my-1 me-2"}>#software</a>
                  <a href={"#"} className={"btn btn-outline-secondary btn-sm px-3 my-1 me-2"}>#it</a>
                  <a href={"#"} className={"btn btn-outline-secondary btn-sm px-3 my-1 me-2"}>#network</a>
                  <a href={"#"} className={"btn btn-outline-secondary btn-sm px-3 my-1 me-2"}>#engineering</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html10"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Popular tags widget -->\n<div class=\"card card-body\">\n  <h3 class=\"h5\">Tags</h3>\n  <div class=\"d-flex flex-wrap\">\n    <a href=\"#\" class=\"btn btn-outline-secondary btn-sm px-3 my-1 me-2\">#lifestyle</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary btn-sm px-3 my-1 me-2\">#ux</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary btn-sm px-3 my-1 me-2\">#tech</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary btn-sm px-3 my-1 me-2\">#user</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary btn-sm px-3 my-1 me-2\">#software</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary btn-sm px-3 my-1 me-2\">#it</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary btn-sm px-3 my-1 me-2\">#network</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary btn-sm px-3 my-1 me-2\">#engineering</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Post comments */}
        <section id={"blog-comments"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Post comments</h2>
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
            <div className={"tab-pane fade show active"} id={"preview11"} role={"tabpanel"} style={{ "maxWidth": "60rem" }}>
              <div className={"pt-2 pb-4"}>
                <div className={"d-flex align-items-center justify-content-between pb-2 mb-1"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <img src={"/assets/img/avatar/03.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                    <div className={"ps-3"}>
                      <h6 className={"fw-semibold mb-0"}>Esther Howard</h6>
                      <span className={"fs-sm text-muted"}>4 mins ago</span>
                    </div>
                  </div>
                  <a href={"#"} className={"nav-link fs-sm px-0"}>
                    <i className={"bx bx-share fs-lg me-2"}></i>
                    Reply
                  </a>
                </div>
                <p className={"mb-0"}>Nibh enim porta ut augue felis, donec sit luctus. Quis ullamcorper dolor sit mauris. Hendrerit eu libero, eu tristique sodales ultrices etiam adipiscing. Donec viverra sodales arcu gravida nibh at. Neque lobortis quis porta integer et placerat lectus scelerisque. Velit eget malesuada morbi faucibus at sed euismod. Tortor, eu ut id tincidunt leo placerat luctus.</p>
              </div>
              <hr className={"my-2"} />
              <div className={"pt-4 pb-2"}>
                <div className={"d-flex align-items-center justify-content-between pb-2 mb-1"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <img src={"/assets/img/avatar/02.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                    <div className={"ps-3"}>
                      <h6 className={"fw-semibold mb-0"}>Ralph Edwards</h6>
                      <span className={"fs-sm text-muted"}>September 9 at 12:48</span>
                    </div>
                  </div>
                  <a href={"#"} className={"nav-link fs-sm px-0"}>
                    <i className={"bx bx-share fs-lg me-2"}></i>
                    Reply
                  </a>
                </div>
                <p className={"mb-0 pb-2"}>Eget amet, ac scelerisque tellus sed. Sapien duis sit neque pulvinar. Est sit aenean nisl etiam donec mattis ut diam. Luctus massa eu nunc aliquam viverra tempus, eu amet, luctus. Ac faucibus vestibulum eu lacus. Ullamcorper sem ultrices tincidunt pharetra?</p>
                <div className={"position-relative ps-4 mt-4"}>
                  <span className={"position-absolute top-0 start-0 w-1 h-100 bg-primary"}></span>
                  <div className={"d-flex align-items-center justify-content-between ps-3 pb-2 mb-1"}>
                    <div className={"d-flex align-items-center me-3"}>
                      <img src={"/assets/img/avatar/05.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                      <div className={"ps-3"}>
                        <h6 className={"fw-semibold mb-0"}>Albert Flores</h6>
                        <span className={"fs-sm text-muted"}>16 hours ago</span>
                      </div>
                    </div>
                    <a href={"#"} className={"nav-link fs-sm px-0"}>
                      <i className={"bx bx-share fs-lg me-2"}></i>
                      Reply
                    </a>
                  </div>
                  <p className={"ps-3 mb-0"}><a href={"#"} className={"fw-semibold text-decoration-none"}>@Ralph Edwards</a> Vulputate malesuada amet, consequat ullamcorper. Orci, cras maecenas in sit purus pellentesque. Ridiculus blandit pellentesque eget arcu morbi nisl. Morbi volutpat adipiscing sapien sed ut tempor.</p>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html11"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Post comments -->\n\n<!-- Comment -->\n<div class=\"py-4\">\n  <div class=\"d-flex align-items-center justify-content-between pb-2 mb-1\">\n    <div class=\"d-flex align-items-center me-3\">\n      <img src=\"assets/img/avatar/03.jpg\" class=\"rounded-circle\" width=\"48\" alt=\"Avatar\">\n      <div class=\"ps-3\">\n        <h6 class=\"fw-semibold mb-0\">Esther Howard</h6>\n        <span class=\"fs-sm text-muted\">4 mins ago</span>\n      </div>\n    </div>\n    <a href=\"#\" class=\"nav-link fs-sm px-0\">\n      <i class=\"bx bx-share fs-lg me-2\"></i>\n      Reply\n    </a>\n  </div>\n  <p class=\"mb-0\">Nibh enim porta ut augue felis, donec sit luctus. Quis ullamcorper dolor sit mauris. Hendrerit eu libero, eu tristique sodales ultrices etiam adipiscing. Donec viverra sodales arcu gravida nibh at. Neque lobortis quis porta integer et placerat lectus scelerisque. Velit eget malesuada morbi faucibus at sed euismod. Tortor, eu ut id tincidunt leo placerat luctus.</p>\n</div>\n\n<hr class=\"my-2\">\n\n<!-- Comment -->\n<div class=\"py-4\">\n  <div class=\"d-flex align-items-center justify-content-between pb-2 mb-1\">\n    <div class=\"d-flex align-items-center me-3\">\n      <img src=\"assets/img/avatar/02.jpg\" class=\"rounded-circle\" width=\"48\" alt=\"Avatar\">\n      <div class=\"ps-3\">\n        <h6 class=\"fw-semibold mb-0\">Ralph Edwards</h6>\n        <span class=\"fs-sm text-muted\">September 9 at 12:48</span>\n      </div>\n    </div>\n    <a href=\"#\" class=\"nav-link fs-sm px-0\">\n      <i class=\"bx bx-share fs-lg me-2\"></i>\n      Reply\n    </a>\n  </div>\n  <p class=\"mb-0 pb-2\">Eget amet, ac scelerisque tellus sed. Sapien duis sit neque pulvinar. Est sit aenean nisl etiam donec mattis ut diam. Luctus massa eu nunc aliquam viverra tempus, eu amet, luctus. Ac faucibus vestibulum eu lacus. Ullamcorper sem ultrices tincidunt pharetra?</p>\n\n  <!-- Comment reply -->\n  <div class=\"position-relative ps-4 mt-4\">\n    <span class=\"position-absolute top-0 start-0 w-1 h-100 bg-primary\"></span>\n    <div class=\"d-flex align-items-center justify-content-between ps-3 pb-2 mb-1\">\n      <div class=\"d-flex align-items-center me-3\">\n        <img src=\"assets/img/avatar/05.jpg\" class=\"rounded-circle\" width=\"48\" alt=\"Avatar\">\n        <div class=\"ps-3\">\n          <h6 class=\"fw-semibold mb-0\">Albert Flores</h6>\n          <span class=\"fs-sm text-muted\">16 hours ago</span>\n        </div>\n      </div>\n      <a href=\"#\" class=\"nav-link fs-sm px-0\">\n        <i class=\"bx bx-share fs-lg me-2\"></i>\n        Reply\n      </a>\n    </div>\n    <p class=\"ps-3 mb-0\"><a href=\"#\" class=\"fw-semibold text-decoration-none\">@Ralph Edwards</a> Vulputate malesuada amet, consequat ullamcorper. Orci, cras maecenas in sit purus pellentesque. Ridiculus blandit pellentesque eget arcu morbi nisl. Morbi volutpat adipiscing sapien sed ut tempor.</p>\n  </div>\n</div>"}</code></pre>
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
          <a href={"#blog-card-vertical"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Post preview card: Vertical (grid)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-card-horizontal"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Post preview card: Horizontal (list)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-card-vertical-alt"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Alt post preview card: Vertical (grid)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-card-horizontal-alt"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Alt post preview card: Horizontal (list)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-card-hover-bg"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Color background on hover</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-podcast"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Podcast preview card</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-simple-feed"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Simple feed</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-categories"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Categories widget</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-recent-posts"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Popular / recent posts widget</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-tags"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Tags widget</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#blog-comments"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Post comments</a>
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
