import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/testimonials.html. Original HTML was not modified. */
export default function Testimonials(): JSX.Element {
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
                <a href={"progress-bars.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Progress bars</a>
                <a href={"social-buttons.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Social buttons</a>
                <a href={"spinners.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Spinners</a>
                <a href={"steps.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Steps</a>
                <a href={"tabs.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tabs</a>
                <a href={"team.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Team</a>
                <a href={"testimonials.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Testimonials / reviews</a>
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
            <h1 className={"pb-1"}>Testimonials / reviews</h1>
            <p className={"text-muted fs-lg mb-2"}>Component is designed to showcase testimonials from satisfied clients or reviews of the products on your website.</p>
          </div>
          <span className={"badge bg-warning mb-2"}>Silicon component</span>
        </div>
        

        {/* Quotation */}
        <section id={"quotation"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Quotation</h2>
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
              <figure className={"position-relative mt-1 ps-4 mb-0"} style={{ "maxWidth": "60rem" }}>
                <span className={"position-absolute top-0 start-0 w-3 h-100 bg-primary"}></span>
                <blockquote className={"blockquote fs-xl fw-medium text-dark ps-1 ps-sm-3"}>
                  <p>Sollicitudin eget massa, elementum, purus nec fermentum vitae, elementum. Tincidunt vulputate lorem cursus id. Dictum tincidunt mi ornare tristique. Id sit elit pulvinar eu. Tempus vel, mauris sed proin aliquet vulputate cras est. Ut ornare eget a viverra.</p>
                </blockquote>
                <figcaption className={"d-flex align-items-center pt-3 ps-1 ps-sm-3"}>
                  <img src={"/assets/img/avatar/04.jpg"} width={48} className={"rounded-circle"} alt={"Jane Cooper"} />
                  <div className={"ps-3"}>
                    <h6 className={"fw-semibold lh-base mb-0"}>Jane Cooper</h6>
                    <span className={"fs-sm text-muted"}>CEO of Ipsum Company</span>
                  </div>
                </figcaption>
              </figure>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Quotation -->\n<figure class=\"position-relative ps-4\">\n  <span class=\"position-absolute top-0 start-0 w-3 h-100 bg-primary\"></span>\n  <blockquote class=\"blockquote fs-xl fw-medium text-dark ps-1 ps-sm-3\">\n    <p>Sollicitudin eget massa, elementum, purus nec fermentum vitae, elementum. Tincidunt vulputate lorem cursus id. Dictum tincidunt mi ornare tristique. Id sit elit pulvinar eu. Tempus vel, mauris sed proin aliquet vulputate cras est. Ut ornare eget a viverra.</p>\n  </blockquote>\n  <figcaption class=\"d-flex align-items-center pt-3 ps-1 ps-sm-3\">\n    <img src=\"assets/img/avatar/04.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Jane Cooper\">\n    <div class=\"ps-3\">\n      <h6 class=\"fw-semibold lh-base mb-0\">Jane Cooper</h6>\n      <span class=\"fs-sm text-muted\">CEO of Ipsum Company</span>\n    </div>\n  </figcaption>\n</figure>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Testimonial: Style 1 */}
        <section id={"testimonial-1"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Testimonial: Style 1</h2>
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
              <figure className={"card h-100 position-relative border-0 shadow-sm pt-4 mt-4 mb-0"} style={{ "width": "37rem" }}>
                <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                  <i className={"bx bxs-quote-left"}></i>
                </span>
                <blockquote className={"card-body mb-0"}>
                  <p className={"mb-0"}>Pulvinar urna condimentum amet tempor, ornare integer. Lorem odio justo malesuada suspendisse viverra aliquet quisque turpis non. Feugiat in odio non nunc ornare consectetur. Vestibulum nunc lectus auctor quis. Natoque lectus tortor lacus.</p>
                </blockquote>
                <figcaption className={"card-footer border-0 d-flex align-items-center pt-0"}>
                  <img src={"/assets/img/avatar/10.jpg"} width={48} className={"rounded-circle"} alt={"Jerome Bell"} />
                  <div className={"ps-3"}>
                    <h6 className={"fw-semibold lh-base mb-0"}>Jerome Bell</h6>
                    <span className={"fs-sm text-muted"}>Co-founder of Lorem Company</span>
                  </div>
                </figcaption>
              </figure>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Testimonial: Style 1 -->\n<figure class=\"card h-100 position-relative border-0 shadow-sm pt-4 mt-4\">\n  <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n    <i class=\"bx bxs-quote-left\"></i>\n  </span>\n  <blockquote class=\"card-body mb-0\">\n    <p class=\"mb-0\">Pulvinar urna condimentum amet tempor, ornare integer. Lorem odio justo malesuada suspendisse viverra aliquet quisque turpis non. Feugiat in odio non nunc ornare consectetur. Vestibulum nunc lectus auctor quis. Natoque lectus tortor lacus.</p>\n  </blockquote>\n  <figcaption class=\"card-footer border-0 d-flex align-items-center pt-0\">\n    <img src=\"assets/img/avatar/10.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Jerome Bell\">\n    <div class=\"ps-3\">\n      <h6 class=\"fw-semibold lh-base mb-0\">Jerome Bell</h6>\n      <span class=\"fs-sm text-muted\">Co-founder of Lorem Company</span>\n    </div>\n  </figcaption>\n</figure>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Testimonial: Style 2 */}
        <section id={"testimonial-2"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Testimonial: Style 2</h2>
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
                <div className={"col-md-4"}>
                  <div className={"position-relative d-flex h-100"}>
                    <div className={"position-absolute top-0 start-0 w-100 h-100 rounded-3 bg-size-cover bg-repeat-0 bg-position-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/03.jpg)" }}></div>
                  </div>
                </div>
                <div className={"col-md-8"}>
                  <figure className={"card position-relative border-0 shadow-sm py-3 p-0 p-xxl-4 mt-4 mb-0 ms-xxl-4"}>
                    <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-xxl-5"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body mt-2 mb-0"}>
                      <p className={"fs-lg"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris.</p>
                    </blockquote>
                    <figcaption className={"card-footer border-0 d-sm-flex pt-0 mt-n3 mt-lg-0"}>
                      <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-4"}>
                        <img src={"/assets/img/avatar/05.jpg"} width={48} className={"d-md-none rounded-circle"} alt={"Ralph Edwards"} />
                        <div className={"ps-3 ps-md-0"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                          <span className={"fs-sm text-muted"}>Head of Marketing</span>
                        </div>
                      </div>
                      <img src={"/assets/img/brands/02.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Testimonial: Style 2. Should be placed inside .container -->\n<div class=\"row\">\n  <div class=\"col-md-4\">\n    <div class=\"position-relative d-flex h-100\">\n      <div class=\"position-absolute top-0 start-0 w-100 h-100 rounded-3 bg-size-cover bg-repeat-0 bg-position-center\" style=\"background-image: url(assets/img/testimonials/03.jpg);\"></div>\n    </div>\n  </div>\n  <div class=\"col-md-8\">\n    <figure class=\"card position-relative border-0 shadow-sm py-3 p-0 p-lg-4 mt-4 mb-0 ms-xl-5\">\n      <span class=\"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-lg-5\">\n        <i class=\"bx bxs-quote-left\"></i>\n      </span>\n      <blockquote class=\"card-body mt-2 mb-0\">\n        <p class=\"fs-lg\">Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris.</p>\n      </blockquote>\n      <figcaption class=\"card-footer border-0 d-sm-flex pt-0 mt-n3 mt-lg-0\">\n        <div class=\"d-flex align-items-center border-end-sm pe-sm-4 me-sm-4\">\n          <img src=\"assets/img/avatar/05.jpg\" width=\"48\" class=\"d-md-none rounded-circle\" alt=\"Ralph Edwards\">\n          <div class=\"ps-3 ps-md-0\">\n            <h5 class=\"fw-semibold lh-base mb-0\">Ralph Edwards</h5>\n            <span class=\"fs-sm text-muted\">Head of Marketing</span>\n          </div>\n        </div>\n        <img src=\"assets/img/brands/02.svg\" width=\"160\" class=\"d-block mt-2 ms-5 mt-sm-0 ms-sm-0\" alt=\"Company logo\">\n      </figcaption>\n    </figure>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Testimonial: Style 3 */}
        <section id={"testimonial-3"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Testimonial: Style 3</h2>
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
              <div className={"card border-0 bg-secondary p-1 p-sm-0 p-md-2"} style={{ "maxWidth": "400px" }}>
                <img src={"/assets/img/landing/app-showcase-3/integrations/magento-color-light.svg"} className={"d-block d-dark-mode-none mx-auto"} width={165} alt={"Magento"} />
                <img src={"/assets/img/landing/app-showcase-3/integrations/magento-color-dark.svg"} className={"d-none d-dark-mode-block mx-auto"} width={165} alt={"Magento"} />
                <div className={"card-body text-center pt-1"}>
                  <p className={"pb-3 mb-3"}>Differentiate your app from the competition with this SaaS platform's outstanding performance and exceptional API for implementing AI models into your application.</p>
                  <img src={"/assets/img/avatar/55.jpg"} className={"d-inline-block rounded-circle"} width={80} alt={"Avatar"} />
                  <div className={"pt-2 mt-1"}>
                    <h3 className={"fs-lg mb-1"}>Christopher Davis</h3>
                    <p className={"fs-sm text-muted mb-0"}>Network Administrator</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Testimonial: Style 3 -->\n<div class=\"card border-0 bg-secondary p-1 p-sm-0 p-md-2\">\n  <img src=\"assets/img/landing/app-showcase-3/integrations/magento-color-light.svg\" class=\"d-block d-dark-mode-none mx-auto\" width=\"165\" alt=\"Magento\">\n  <img src=\"assets/img/landing/app-showcase-3/integrations/magento-color-dark.svg\" class=\"d-none d-dark-mode-block mx-auto\" width=\"165\" alt=\"Magento\">\n  <div class=\"card-body text-center pt-1\">\n    <p class=\"pb-3 mb-3\">Differentiate your app from the competition with this SaaS platform's outstanding performance and exceptional API for implementing AI models into your application.</p>\n    <img src=\"assets/img/avatar/55.jpg\" class=\"d-inline-block rounded-circle\" width=\"80\" alt=\"Avatar\">\n    <div class=\"pt-2 mt-1\">\n      <h3 class=\"fs-lg mb-1\">Christopher Davis</h3>\n      <p class=\"fs-sm text-muted mb-0\">Network Administrator</p>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Review: Style 1 */}
        <section id={"review-1"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Review: Style 1</h2>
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
              <figure className={"d-flex flex-column h-100 mt-4 mb-0"} style={{ "width": "20rem" }}>
                <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                  <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                    <i className={"bx bxs-quote-left"}></i>
                  </span>
                  <blockquote className={"card-body pb-3 mb-0"}>
                    <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>
                  </blockquote>
                  <div className={"card-footer border-0 text-nowrap pt-0"}>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bx-star text-muted opacity-75"}></i>
                    <i className={"bx bx-star text-muted opacity-75"}></i>
                  </div>
                </div>
                <figcaption className={"d-flex align-items-center pt-4"}>
                  <img src={"/assets/img/avatar/03.jpg"} width={48} className={"rounded-circle"} alt={"Fannie Summers"} />
                  <div className={"ps-3"}>
                    <h6 className={"fs-sm fw-semibold mb-0"}>Fannie Summers</h6>
                    <span className={"fs-xs text-muted"}>Designer</span>
                  </div>
                </figcaption>
              </figure>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Review: Style 1 -->\n<figure class=\"d-flex flex-column h-100 mt-4\">\n  <div class=\"card h-100 position-relative border-0 shadow-sm pt-4\">\n    <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n      <i class=\"bx bxs-quote-left\"></i>\n    </span>\n    <blockquote class=\"card-body pb-3 mb-0\">\n      <p class=\"mb-0\">Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>\n    </blockquote>\n    <div class=\"card-footer border-0 text-nowrap pt-0\">\n      <i class=\"bx bxs-star text-warning\"></i>\n      <i class=\"bx bxs-star text-warning\"></i>\n      <i class=\"bx bxs-star text-warning\"></i>\n      <i class=\"bx bx-star text-muted opacity-75\"></i>\n      <i class=\"bx bx-star text-muted opacity-75\"></i>\n    </div>\n  </div>\n  <figcaption class=\"d-flex align-items-center pt-4\">\n    <img src=\"assets/img/avatar/03.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Fannie Summers\">\n    <div class=\"ps-3\">\n      <h6 class=\"fs-sm fw-semibold mb-0\">Fannie Summers</h6>\n      <span class=\"fs-xs text-muted\">Designer</span>\n    </div>\n  </figcaption>\n</figure>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Review: Style 2 */}
        <section id={"review-2"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Review: Style 2</h2>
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
              <div className={"d-flex flex-column flex-sm-row align-items-start align-items-sm-center"} style={{ "maxWidth": "560px" }}>
                <div className={"position-relative bg-light-subtle rounded-circle flex-shrink-0 zindex-1 p-2 ms-4 ms-sm-0 mb-n5 mb-sm-0 me-sm-n5"}>
                  <img src={"/assets/img/avatar/51.jpg"} className={"rounded-circle"} width={80} alt={"Avatar"} />
                </div>
                <div className={"card border-0 bg-secondary pt-5 pb-1 px-1 ps-sm-5 pe-sm-3 py-sm-3"}>
                  <div className={"card-body"}>
                    <div className={"fs-lg text-nowrap mb-3"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                    </div>
                    <p className={"text-body fs-lg mb-3"}>This app has completely transformed the way I approach my finances. It's packed with useful features and it's helped me stay on top of my finances and reach my financial goals.</p>
                    <h6 className={"fs-lg mb-0"}>Jenny Wilson</h6>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Review: Style 2 -->\n<div class=\"d-flex flex-column flex-sm-row align-items-start align-items-sm-center\">\n  <div class=\"position-relative bg-light-subtle rounded-circle flex-shrink-0 zindex-1 p-2 ms-4 ms-sm-0 mb-n5 mb-sm-0 me-sm-n5\">\n    <img src=\"assets/img/avatar/51.jpg\" class=\"rounded-circle\" width=\"80\" alt=\"Avatar\">\n  </div>\n  <div class=\"card border-0 bg-secondary pt-5 pb-1 px-1 ps-sm-5 pe-sm-3 py-sm-3\">\n    <div class=\"card-body\">\n      <div class=\"fs-lg text-nowrap mb-3\">\n        <i class=\"bx bxs-star text-warning\"></i>\n        <i class=\"bx bxs-star text-warning\"></i>\n        <i class=\"bx bxs-star text-warning\"></i>\n        <i class=\"bx bxs-star text-warning\"></i>\n        <i class=\"bx bx-star text-muted opacity-75\"></i>\n      </div>\n      <p class=\"text-body fs-lg mb-3\">This app has completely transformed the way I approach my finances. It's packed with useful features and it's helped me stay on top of my finances and reach my financial goals.</p>\n      <h6 class=\"fs-lg mb-0\">Jenny Wilson</h6>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Testimonials slider: Style 1 */}
        <section id={"testimonials-slider-1"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Testimonials slider: Style 1</h2>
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
              <div className={"position-relative px-sm-5"} style={{ "maxWidth": "61rem" }}>
                <button type={"button"} id={"prev"} className={"btn btn-prev btn-icon btn-sm position-absolute top-50 translate-middle-y start-0 d-none d-sm-inline-flex mt-n4"} aria-label={"Previous"}>
                  <i className={"bx bx-chevron-left"}></i>
                </button>
                <button type={"button"} id={"next"} className={"btn btn-next btn-icon btn-sm position-absolute top-50 translate-middle-y end-0 d-none d-sm-inline-flex mt-n4"} aria-label={"Next"}>
                  <i className={"bx bx-chevron-right"}></i>
                </button>
                <div className={"swiper swiper-nav-onhover pt-1 mx-md-2"} data-swiper-options={"{\n                  \"spaceBetween\": 12,\n                  \"loop\": true,\n                  \"pagination\": {\n                    \"el\": \".swiper-pagination\",\n                    \"clickable\": true\n                  },\n                  \"navigation\": {\n                    \"prevEl\": \"#prev\",\n                    \"nextEl\": \"#next\"\n                  }\n                }"}>
                  <div className={"swiper-wrapper pt-4 pb-3"}>
                    <div className={"swiper-slide h-auto px-2"}>
                      <figure className={"card h-100 position-relative border-0 shadow-sm py-3 p-0 p-xxl-4 my-0"}>
                        <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-xxl-5"}>
                          <i className={"bx bxs-quote-left"}></i>
                        </span>
                        <blockquote className={"card-body mt-2 mb-2"}>
                          <p className={"fs-lg mb-0"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa lobortis facilisis.</p>
                        </blockquote>
                        <figcaption className={"card-footer d-flex align-items-center border-0 pt-0 mt-n2 mt-lg-0"}>
                          <img src={"/assets/img/avatar/14.jpg"} width={60} className={"rounded-circle"} alt={"Annette Black"} />
                          <div className={"ps-3"}>
                            <h6 className={"fw-semibold lh-base mb-0"}>Annette Black</h6>
                            <span className={"fs-sm text-muted"}>QA Engineer in Company Name</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                    <div className={"swiper-slide h-auto px-2"}>
                      <figure className={"card h-100 position-relative border-0 shadow-sm py-3 p-0 p-xxl-4 my-0"}>
                        <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-xxl-5"}>
                          <i className={"bx bxs-quote-left"}></i>
                        </span>
                        <blockquote className={"card-body mt-2 mb-2"}>
                          <p className={"fs-lg mb-0"}>Id nibh sed purus eu. Viverra eu sed quam pellentesque magna ac sit odio. Mi at interdum hendrerit neque vulputate semper vulputate. Et augue lacinia magna tempor blandit dui porttitor in senectus. Porttitor nulla in ac in quis. Et ultrices lacus, nunc at nulla eu sodales. At aliquam euismod est in praesent ornare etiam id.</p>
                        </blockquote>
                        <figcaption className={"card-footer d-flex align-items-center border-0 pt-0 mt-n2 mt-lg-0"}>
                          <img src={"/assets/img/avatar/11.jpg"} width={60} className={"rounded-circle"} alt={"Jerome Bell"} />
                          <div className={"ps-3"}>
                            <h6 className={"fw-semibold lh-base mb-0"}>Jerome Bell</h6>
                            <span className={"fs-sm text-muted"}>Co-founder of Lorem Company</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                    <div className={"swiper-slide h-auto px-2"}>
                      <figure className={"card h-100 position-relative border-0 shadow-sm py-3 p-0 p-xxl-4 my-0"}>
                        <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-xxl-5"}>
                          <i className={"bx bxs-quote-left"}></i>
                        </span>
                        <blockquote className={"card-body mt-2 mb-2"}>
                          <p className={"fs-lg mb-0"}>Nec iaculis fermentum interdum habitasse feugiat massa id pellentesque. Ut porta gravida lobortis facilisis dui augue. Fringilla nunc porttitor eget dictum tempus. Lorem erat eu congue curabitur est. Pulvinar morbi pulvinar venenatis rhoncus egestas euismod massa mauris. Vestibulum nunc lectus auctor quis. Natoque lectus tortor lacus.</p>
                        </blockquote>
                        <figcaption className={"card-footer d-flex align-items-center border-0 pt-0 mt-n2 mt-lg-0"}>
                          <img src={"/assets/img/avatar/13.jpg"} width={60} className={"rounded-circle"} alt={"Robert Fox"} />
                          <div className={"ps-3"}>
                            <h6 className={"fw-semibold lh-base mb-0"}>Robert Fox</h6>
                            <span className={"fs-sm text-muted"}>CEO of Ipsum Company</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                  <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html7"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Testimonials slider: Style 1 -->\n<div class=\"position-relative px-sm-5\">\n\n  <!-- Prev button -->\n  <button type=\"button\" id=\"prev\" class=\"btn btn-prev btn-icon btn-sm position-absolute top-50 translate-middle-y start-0 d-none d-sm-inline-flex mt-n4\" aria-label=\"Previous\">\n    <i class=\"bx bx-chevron-left\"></i>\n  </button>\n\n  <!-- Next button -->\n  <button type=\"button\" id=\"next\" class=\"btn btn-next btn-icon btn-sm position-absolute top-50 translate-middle-y end-0 d-none d-sm-inline-flex mt-n4\" aria-label=\"Next\">\n    <i class=\"bx bx-chevron-right\"></i>\n  </button>\n\n  <!-- Slider -->\n  <div class=\"swiper swiper-nav-onhover pt-1 mx-md-2\" data-swiper-options='{\n    \"spaceBetween\": 12,\n    \"loop\": true,\n    \"pagination\": {\n      \"el\": \".swiper-pagination\",\n      \"clickable\": true\n    },\n    \"navigation\": {\n      \"prevEl\": \"#prev\",\n      \"nextEl\": \"#next\"\n    }\n  }'>\n    <div class=\"swiper-wrapper pt-4 pb-3\">\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto px-2\">\n        <figure class=\"card h-100 position-relative border-0 shadow-sm py-3 p-0 p-xxl-4 my-0\">\n          <span class=\"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-xxl-5\">\n            <i class=\"bx bxs-quote-left\"></i>\n          </span>\n          <blockquote class=\"card-body mt-2 mb-2\">\n            <p class=\"fs-lg mb-0\">Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa lobortis facilisis.</p>\n          </blockquote>\n          <figcaption class=\"card-footer d-flex align-items-center border-0 pt-0 mt-n2 mt-lg-0\">\n            <img src=\"assets/img/avatar/14.jpg\" width=\"60\" class=\"rounded-circle\" alt=\"Annette Black\">\n            <div class=\"ps-3\">\n              <h6 class=\"fw-semibold lh-base mb-0\">Annette Black</h6>\n              <span class=\"fs-sm text-muted\">QA Engineer in Company Name</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto px-2\">\n        <figure class=\"card h-100 position-relative border-0 shadow-sm py-3 p-0 p-xxl-4 my-0\">\n          <span class=\"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-xxl-5\">\n            <i class=\"bx bxs-quote-left\"></i>\n          </span>\n          <blockquote class=\"card-body mt-2 mb-2\">\n            <p class=\"fs-lg mb-0\">Id nibh sed purus eu. Viverra eu sed quam pellentesque magna ac sit odio. Mi at interdum hendrerit neque vulputate semper vulputate. Et augue lacinia magna tempor blandit dui porttitor in senectus. Porttitor nulla in ac in quis. Et ultrices lacus, nunc at nulla eu sodales. At aliquam euismod est in praesent ornare etiam id.</p>\n          </blockquote>\n          <figcaption class=\"card-footer d-flex align-items-center border-0 pt-0 mt-n2 mt-lg-0\">\n            <img src=\"assets/img/avatar/11.jpg\" width=\"60\" class=\"rounded-circle\" alt=\"Jerome Bell\">\n            <div class=\"ps-3\">\n              <h6 class=\"fw-semibold lh-base mb-0\">Jerome Bell</h6>\n              <span class=\"fs-sm text-muted\">Co-founder of Lorem Company</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto px-2\">\n        <figure class=\"card h-100 position-relative border-0 shadow-sm py-3 p-0 p-xxl-4 my-0\">\n          <span class=\"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-xxl-5\">\n            <i class=\"bx bxs-quote-left\"></i>\n          </span>\n          <blockquote class=\"card-body mt-2 mb-2\">\n            <p class=\"fs-lg mb-0\">Nec iaculis fermentum interdum habitasse feugiat massa id pellentesque. Ut porta gravida lobortis facilisis dui augue. Fringilla nunc porttitor eget dictum tempus. Lorem erat eu congue curabitur est. Pulvinar morbi pulvinar venenatis rhoncus egestas euismod massa mauris. Vestibulum nunc lectus auctor quis. Natoque lectus tortor lacus.</p>\n          </blockquote>\n          <figcaption class=\"card-footer d-flex align-items-center border-0 pt-0 mt-n2 mt-lg-0\">\n            <img src=\"assets/img/avatar/13.jpg\" width=\"60\" class=\"rounded-circle\" alt=\"Robert Fox\">\n            <div class=\"ps-3\">\n              <h6 class=\"fw-semibold lh-base mb-0\">Robert Fox</h6>\n              <span class=\"fs-sm text-muted\">CEO of Ipsum Company</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n    </div>\n\n    <!-- Pagination -->\n    <div class=\"swiper-pagination position-relative pt-2 pt-sm-3 mt-4\"></div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Testimonials slider: Style 2 */}
        <section id={"testimonials-slider-2"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Testimonials slider: Style 2</h2>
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
              <div className={"row"}>
                <div className={"col-md-4 d-none d-md-block"}>
                  <div className={"swiper-tabs"}>
                    <div id={"author-1"} className={"card bg-transparent border-0 swiper-tab active"}>
                      <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/03.jpg)" }}></div>
                      <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                        <img src={"/assets/img/brands/01.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                        <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                          <span className={"fs-sm text-muted"}>Head of Marketing <span className={"d-xl-none d-inline"}>at Lorem Ltd.</span></span>
                        </div>
                      </div>
                    </div>
                    <div id={"author-2"} className={"card bg-transparent border-0 swiper-tab"}>
                      <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/02.jpg)" }}></div>
                      <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                        <img src={"/assets/img/brands/02.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                        <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                          <span className={"fs-sm text-muted"}>Strategic Advisor <span className={"d-xl-none d-inline"}>at Company LLC</span></span>
                        </div>
                      </div>
                    </div>
                    <div id={"author-3"} className={"card bg-transparent border-0 swiper-tab"}>
                      <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/01.jpg)" }}></div>
                      <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                        <img src={"/assets/img/brands/04.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                        <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                          <span className={"fs-sm text-muted"}>Project Manager <span className={"d-xl-none d-inline"}>at Ipsum Ltd.</span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={"col-md-8"}>
                  <div className={"card border-0 shadow-sm p-4 p-xxl-5 ms-xxl-4"}>
                    <div className={"d-flex justify-content-between pb-4 mb-2"}>
                      <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none"}>
                        <i className={"bx bxs-quote-left"}></i>
                      </span>
                      <div className={"d-flex"}>
                        <button type={"button"} id={"prev2"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                          <i className={"bx bx-chevron-left"}></i>
                        </button>
                        <button type={"button"} id={"next2"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                          <i className={"bx bx-chevron-right"}></i>
                        </button>
                      </div>
                    </div>      
                    <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                      \"spaceBetween\": 24,\n                      \"loop\": true,\n                      \"tabs\": true,\n                      \"pagination\": {\n                        \"el\": \".swiper-pagination\",\n                        \"clickable\": true\n                      },\n                      \"navigation\": {\n                        \"prevEl\": \"#prev2\",\n                        \"nextEl\": \"#next2\"\n                      }\n                    }"}>
                      <div className={"swiper-wrapper"}>
                        <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-1"}>
                          <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                            <blockquote className={"card-body p-0 mb-0"}>
                              <p className={"fs-lg mb-0"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa. Tortor ullamcorper lacus. Pellentesque lectus adipiscing aenean volutpat tortor habitant.</p>
                            </blockquote>
                            <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                              <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                                <img src={"/assets/img/avatar/05.jpg"} width={48} className={"rounded-circle"} alt={"Ralph Edwards"} />
                                <div className={"ps-3"}>
                                  <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                                  <span className={"fs-sm text-muted"}>Head of Marketing</span>
                                </div>
                              </div>
                              <img src={"/assets/img/brands/01.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                            </figcaption>
                          </figure>
                        </div>
                        <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-2"}>
                          <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                            <blockquote className={"card-body p-0 mb-0"}>
                              <p className={"fs-lg mb-0"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet. Nascetur lobortis diam, duis orci.</p>
                            </blockquote>
                            <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                              <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                                <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                                <div className={"ps-3"}>
                                  <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                                  <span className={"fs-sm text-muted"}>Strategic Advisor</span>
                                </div>
                              </div>
                              <img src={"/assets/img/brands/02.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                            </figcaption>
                          </figure>
                        </div>
                        <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-3"}>
                          <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                            <blockquote className={"card-body p-0 mb-0"}>
                              <p className={"fs-lg mb-0"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar. In ac fermentum sit in orci.</p>
                            </blockquote>
                            <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                              <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                                <img src={"/assets/img/avatar/01.jpg"} width={48} className={"rounded-circle"} alt={"Darrell Steward"} />
                                <div className={"ps-3"}>
                                  <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                                  <span className={"fs-sm text-muted"}>Project Manager</span>
                                </div>
                              </div>
                              <img src={"/assets/img/brands/04.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                            </figcaption>
                          </figure>
                        </div>
                      </div>
                      <div className={"swiper-pagination position-relative pt-3 mt-4 d-none d-md-flex"}></div>
                    </div>        
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html8"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Testimonials slider: Style 2. Should be placed inside .container -->\n<div class=\"row\">\n  <div class=\"col-md-4 d-none d-md-block\">\n\n    <!-- Swiper tabs (Author images) -->\n    <div class=\"swiper-tabs\">\n\n      <!-- Author 1 image -->\n      <div id=\"author-1\" class=\"card bg-transparent border-0 swiper-tab active\">\n        <div class=\"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center\" style=\"background-image: url(assets/img/testimonials/03.jpg);\"></div>\n        <div class=\"card-footer d-flex w-100 border-0 pb-0\">\n          <img src=\"assets/img/brands/01.svg\" width=\"160\" class=\"d-none d-xl-block\" alt=\"Company logo\">\n          <div class=\"border-start-xl ps-xl-4 ms-xl-2\">\n            <h5 class=\"fw-semibold lh-base mb-0\">Ralph Edwards</h5>\n            <span class=\"fs-sm text-muted\">Head of Marketing <span class=\"d-xl-none d-inline\">at Lorem Ltd.</span></span>\n          </div>\n        </div>\n      </div>\n\n      <!-- Author 2 image -->\n      <div id=\"author-2\" class=\"card bg-transparent border-0 swiper-tab\">\n        <div class=\"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center\" style=\"background-image: url(assets/img/testimonials/02.jpg);\"></div>\n        <div class=\"card-footer d-flex w-100 border-0 pb-0\">\n          <img src=\"assets/img/brands/02.svg\" width=\"160\" class=\"d-none d-xl-block\" alt=\"Company logo\">\n          <div class=\"border-start-xl ps-xl-4 ms-xl-2\">\n            <h5 class=\"fw-semibold lh-base mb-0\">Annette Black</h5>\n            <span class=\"fs-sm text-muted\">Strategic Advisor <span class=\"d-xl-none d-inline\">at Company LLC</span></span>\n          </div>\n        </div>\n      </div>\n\n      <!-- Author 3 image -->\n      <div id=\"author-3\" class=\"card bg-transparent border-0 swiper-tab\">\n        <div class=\"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center\" style=\"background-image: url(assets/img/testimonials/01.jpg);\"></div>\n        <div class=\"card-footer d-flex w-100 border-0 pb-0\">\n          <img src=\"assets/img/brands/04.svg\" width=\"160\" class=\"d-none d-xl-block\" alt=\"Company logo\">\n          <div class=\"border-start-xl ps-xl-4 ms-xl-2\">\n            <h5 class=\"fw-semibold lh-base mb-0\">Darrell Steward</h5>\n            <span class=\"fs-sm text-muted\">Project Manager <span class=\"d-xl-none d-inline\">at Ipsum Ltd.</span></span>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n  <div class=\"col-md-8\">\n    <div class=\"card border-0 shadow-sm p-4 p-xxl-5 ms-xxl-5\">\n\n      <!-- Slider prev/next buttons + Quotation mark -->\n      <div class=\"d-flex justify-content-between pb-4 mb-2\">\n        <span class=\"btn btn-icon btn-primary btn-lg shadow-primary pe-none\">\n          <i class=\"bx bxs-quote-left\"></i>\n        </span>\n        <div class=\"d-flex\">\n          <button type=\"button\" id=\"prev2\" class=\"btn btn-prev btn-icon btn-sm me-2\" aria-label=\"Previous\">\n            <i class=\"bx bx-chevron-left\"></i>\n          </button>\n          <button type=\"button\" id=\"next2\" class=\"btn btn-next btn-icon btn-sm ms-2\" aria-label=\"Next\">\n            <i class=\"bx bx-chevron-right\"></i>\n          </button>\n        </div>\n      </div>   \n      \n      <!-- Slider -->\n      <div class=\"swiper mx-0 mb-md-n2 mb-xxl-n3\" data-swiper-options='{\n        \"spaceBetween\": 24,\n        \"loop\": true,\n        \"tabs\": true,\n        \"pagination\": {\n          \"el\": \".swiper-pagination\",\n          \"clickable\": true\n        },\n        \"navigation\": {\n          \"prevEl\": \"#prev2\",\n          \"nextEl\": \"#next2\"\n        }\n      }'>\n        <div class=\"swiper-wrapper\">\n\n          <!-- Item -->\n          <div class=\"swiper-slide h-auto\" data-swiper-tab=\"#author-1\">\n            <figure class=\"card h-100 position-relative border-0 bg-transparent\">\n              <blockquote class=\"card-body p-0 mb-0\">\n                <p class=\"fs-lg mb-0\">Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa. Tortor ullamcorper lacus. Pellentesque lectus adipiscing aenean volutpat tortor habitant.</p>\n              </blockquote>\n              <figcaption class=\"card-footer border-0 d-sm-flex d-md-none w-100 pb-2\">\n                <div class=\"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2\">\n                  <img src=\"assets/img/avatar/05.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Ralph Edwards\">\n                  <div class=\"ps-3\">\n                    <h5 class=\"fw-semibold lh-base mb-0\">Ralph Edwards</h5>\n                    <span class=\"fs-sm text-muted\">Head of Marketing</span>\n                  </div>\n                </div>\n                <img src=\"assets/img/brands/01.svg\" width=\"160\" class=\"d-block mt-2 ms-5 mt-sm-0 ms-sm-0\" alt=\"Company logo\">\n              </figcaption>\n            </figure>\n          </div>\n\n          <!-- Item -->\n          <div class=\"swiper-slide h-auto\" data-swiper-tab=\"#author-2\">\n            <figure class=\"card h-100 position-relative border-0 bg-transparent\">\n              <blockquote class=\"card-body p-0 mb-0\">\n                <p class=\"fs-lg mb-0\">Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet. Nascetur lobortis diam, duis orci.</p>\n              </blockquote>\n              <figcaption class=\"card-footer border-0 d-sm-flex d-md-none w-100 pb-2\">\n                <div class=\"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2\">\n                  <img src=\"assets/img/avatar/06.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Annette Black\">\n                  <div class=\"ps-3\">\n                    <h5 class=\"fw-semibold lh-base mb-0\">Annette Black</h5>\n                    <span class=\"fs-sm text-muted\">Strategic Advisor</span>\n                  </div>\n                </div>\n                <img src=\"assets/img/brands/02.svg\" width=\"160\" class=\"d-block mt-2 ms-5 mt-sm-0 ms-sm-0\" alt=\"Company logo\">\n              </figcaption>\n            </figure>\n          </div>\n\n          <!-- Item -->\n          <div class=\"swiper-slide h-auto\" data-swiper-tab=\"#author-3\">\n            <figure class=\"card h-100 position-relative border-0 bg-transparent\">\n              <blockquote class=\"card-body p-0 mb-0\">\n                <p class=\"fs-lg mb-0\">Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar. In ac fermentum sit in orci.</p>\n              </blockquote>\n              <figcaption class=\"card-footer border-0 d-sm-flex d-md-none w-100 pb-2\">\n                <div class=\"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2\">\n                  <img src=\"assets/img/avatar/01.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Darrell Steward\">\n                  <div class=\"ps-3\">\n                    <h5 class=\"fw-semibold lh-base mb-0\">Darrell Steward</h5>\n                    <span class=\"fs-sm text-muted\">Project Manager</span>\n                  </div>\n                </div>\n                <img src=\"assets/img/brands/04.svg\" width=\"160\" class=\"d-block mt-2 ms-5 mt-sm-0 ms-sm-0\" alt=\"Company logo\">\n              </figcaption>\n            </figure>\n          </div>\n        </div>\n\n        <!-- Pagination (bullets) -->\n        <div class=\"swiper-pagination position-relative pt-3 mt-4 d-none d-md-flex\"></div>\n      </div>        \n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Testimonials slider: Style 3 */}
        <section id={"testimonials-slider-3"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Testimonials slider: Style 3</h2>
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
              <div className={"px-2 px-sm-0"}>
                <div className={"swiper"} data-swiper-options={"{\n                  \"slidesPerView\": 1,\n                  \"centeredSlides\": true,\n                  \"spaceBetween\": 8,\n                  \"loop\": true,\n                  \"pagination\": {\n                    \"el\": \".swiper-pagination\",\n                    \"clickable\": true\n                  },\n                  \"breakpoints\": {\n                    \"500\": {\n                      \"slidesPerView\": 2,\n                      \"spaceBetween\": 24\n                    },\n                    \"1650\": {\n                      \"slidesPerView\": 4,\n                      \"spaceBetween\": 24\n                    }\n                  }\n                }"}>
                  <div className={"swiper-wrapper"}>
                    <div className={"swiper-slide h-auto pt-4"}>
                      <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bx-star text-muted opacity-75"}></i>
                            <i className={"bx bx-star text-muted opacity-75"}></i>
                          </div>
                        </div>
                        <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                          <img src={"/assets/img/avatar/03.jpg"} width={48} className={"rounded-circle"} alt={"Fannie Summers"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Fannie Summers</h6>
                            <span className={"fs-xs text-muted"}>Designer</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                    <div className={"swiper-slide h-auto pt-4"}>
                      <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>Phasellus luctus nisi id orci condimentum, at cursus nisl vestibulum. Orci varius natoque penatibus et magnis dis parturient montes.</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                          </div>
                        </div>
                        <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                          <img src={"/assets/img/avatar/02.jpg"} width={48} className={"rounded-circle"} alt={"Robert Fox"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Robert Fox</h6>
                            <span className={"fs-xs text-muted"}>QA Engineer</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                    <div className={"swiper-slide h-auto pt-4"}>
                      <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ipsum odio, bibendum ornare mi at, efficitur urna.</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bx-star text-muted opacity-75"}></i>
                          </div>
                        </div>
                        <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                          <img src={"/assets/img/avatar/04.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                            <span className={"fs-xs text-muted"}>Project Manager</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                    <div className={"swiper-slide h-auto pt-4"}>
                      <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>Etiam augue ante, imperdiet et nunc sed, bibendum faucibus est. Suspendisse egestas facilisis erat eu eleifend.</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bx-star text-muted opacity-75"}></i>
                            <i className={"bx bx-star text-muted opacity-75"}></i>
                          </div>
                        </div>
                        <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                          <img src={"/assets/img/avatar/05.jpg"} width={48} className={"rounded-circle"} alt={"Jerome Bell"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Jerome Bell</h6>
                            <span className={"fs-xs text-muted"}>Developer</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                    <div className={"swiper-slide h-auto pt-4"}>
                      <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>Pellentesque finibus congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bx-star text-muted opacity-75"}></i>
                          </div>
                        </div>
                        <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                          <img src={"/assets/img/avatar/01.jpg"} width={48} className={"rounded-circle"} alt={"Albert Flores"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Albert Flores</h6>
                            <span className={"fs-xs text-muted"}>PR Director</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                    <div className={"swiper-slide h-auto pt-4"}>
                      <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>Nulla volutpat consectetur congue egestas egestas uni suspendisse blandit parturient.</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                          </div>
                        </div>
                        <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                          <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Jenny Wilson"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Jenny Wilson</h6>
                            <span className={"fs-xs text-muted"}>Marketing</span>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                  <div className={"swiper-pagination position-relative pt-1 pt-sm-3 mt-5"}></div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html9"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Testimonials slider: Style 3. Ideally it should be placed outside of any container to make it full width. -->\n<div class=\"px-2 px-sm-0\">\n  <div class=\"swiper\" data-swiper-options='{\n    \"slidesPerView\": 1,\n    \"centeredSlides\": true,\n    \"spaceBetween\": 8,\n    \"loop\": true,\n    \"pagination\": {\n      \"el\": \".swiper-pagination\",\n      \"clickable\": true\n    },\n    \"breakpoints\": {\n      \"500\": {\n        \"slidesPerView\": 2,\n        \"spaceBetween\": 24\n      },\n      \"1000\": {\n        \"slidesPerView\": 4,\n        \"spaceBetween\": 24\n      },\n      \"1500\": {\n        \"slidesPerView\": 6,\n        \"spaceBetween\": 24\n      }\n    }\n  }'>\n    <div class=\"swiper-wrapper\">\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto pt-4\">\n        <figure class=\"d-flex flex-column h-100 px-2 px-sm-0 mb-0\">\n          <div class=\"card h-100 position-relative border-0 shadow-sm pt-4\">\n            <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n              <i class=\"bx bxs-quote-left\"></i>\n            </span>\n            <blockquote class=\"card-body pb-3 mb-0\">\n              <p class=\"mb-0\">Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>\n            </blockquote>\n            <div class=\"card-footer border-0 text-nowrap pt-0\">\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bx-star text-muted opacity-75\"></i>\n              <i class=\"bx bx-star text-muted opacity-75\"></i>\n            </div>\n          </div>\n          <figcaption class=\"d-flex align-items-center ps-4 pt-4\">\n            <img src=\"assets/img/avatar/03.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Fannie Summers\">\n            <div class=\"ps-3\">\n              <h6 class=\"fs-sm fw-semibold mb-0\">Fannie Summers</h6>\n              <span class=\"fs-xs text-muted\">Designer</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto pt-4\">\n        <figure class=\"d-flex flex-column h-100 px-2 px-sm-0 mb-0\">\n          <div class=\"card h-100 position-relative border-0 shadow-sm pt-4\">\n            <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n              <i class=\"bx bxs-quote-left\"></i>\n            </span>\n            <blockquote class=\"card-body pb-3 mb-0\">\n              <p class=\"mb-0\">Phasellus luctus nisi id orci condimentum, at cursus nisl vestibulum. Orci varius natoque penatibus et magnis dis parturient montes.</p>\n            </blockquote>\n            <div class=\"card-footer border-0 text-nowrap pt-0\">\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n            </div>\n          </div>\n          <figcaption class=\"d-flex align-items-center ps-4 pt-4\">\n            <img src=\"assets/img/avatar/02.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Robert Fox\">\n            <div class=\"ps-3\">\n              <h6 class=\"fs-sm fw-semibold mb-0\">Robert Fox</h6>\n              <span class=\"fs-xs text-muted\">QA Engineer</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto pt-4\">\n        <figure class=\"d-flex flex-column h-100 px-2 px-sm-0 mb-0\">\n          <div class=\"card h-100 position-relative border-0 shadow-sm pt-4\">\n            <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n              <i class=\"bx bxs-quote-left\"></i>\n            </span>\n            <blockquote class=\"card-body pb-3 mb-0\">\n              <p class=\"mb-0\">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ipsum odio, bibendum ornare mi at, efficitur urna.</p>\n            </blockquote>\n            <div class=\"card-footer border-0 text-nowrap pt-0\">\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bx-star text-muted opacity-75\"></i>\n            </div>\n          </div>\n          <figcaption class=\"d-flex align-items-center ps-4 pt-4\">\n            <img src=\"assets/img/avatar/04.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Annette Black\">\n            <div class=\"ps-3\">\n              <h6 class=\"fs-sm fw-semibold mb-0\">Annette Black</h6>\n              <span class=\"fs-xs text-muted\">Project Manager</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto pt-4\">\n        <figure class=\"d-flex flex-column h-100 px-2 px-sm-0 mb-0\">\n          <div class=\"card h-100 position-relative border-0 shadow-sm pt-4\">\n            <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n              <i class=\"bx bxs-quote-left\"></i>\n            </span>\n            <blockquote class=\"card-body pb-3 mb-0\">\n              <p class=\"mb-0\">Etiam augue ante, imperdiet et nunc sed, bibendum faucibus est. Suspendisse egestas facilisis erat eu eleifend.</p>\n            </blockquote>\n            <div class=\"card-footer border-0 text-nowrap pt-0\">\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bx-star text-muted opacity-75\"></i>\n              <i class=\"bx bx-star text-muted opacity-75\"></i>\n            </div>\n          </div>\n          <figcaption class=\"d-flex align-items-center ps-4 pt-4\">\n            <img src=\"assets/img/avatar/05.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Jerome Bell\">\n            <div class=\"ps-3\">\n              <h6 class=\"fs-sm fw-semibold mb-0\">Jerome Bell</h6>\n              <span class=\"fs-xs text-muted\">Developer</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto pt-4\">\n        <figure class=\"d-flex flex-column h-100 px-2 px-sm-0 mb-0\">\n          <div class=\"card h-100 position-relative border-0 shadow-sm pt-4\">\n            <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n              <i class=\"bx bxs-quote-left\"></i>\n            </span>\n            <blockquote class=\"card-body pb-3 mb-0\">\n              <p class=\"mb-0\">Pellentesque finibus congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>\n            </blockquote>\n            <div class=\"card-footer border-0 text-nowrap pt-0\">\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bx-star text-muted opacity-75\"></i>\n            </div>\n          </div>\n          <figcaption class=\"d-flex align-items-center ps-4 pt-4\">\n            <img src=\"assets/img/avatar/01.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Albert Flores\">\n            <div class=\"ps-3\">\n              <h6 class=\"fs-sm fw-semibold mb-0\">Albert Flores</h6>\n              <span class=\"fs-xs text-muted\">PR Director</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto pt-4\">\n        <figure class=\"d-flex flex-column h-100 px-2 px-sm-0 mb-0\">\n          <div class=\"card h-100 position-relative border-0 shadow-sm pt-4\">\n            <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n              <i class=\"bx bxs-quote-left\"></i>\n            </span>\n            <blockquote class=\"card-body pb-3 mb-0\">\n              <p class=\"mb-0\">Nulla volutpat consectetur congue egestas egestas uni suspendisse blandit parturient.</p>\n            </blockquote>\n            <div class=\"card-footer border-0 text-nowrap pt-0\">\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n            </div>\n          </div>\n          <figcaption class=\"d-flex align-items-center ps-4 pt-4\">\n            <img src=\"assets/img/avatar/06.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Jenny Wilson\">\n            <div class=\"ps-3\">\n              <h6 class=\"fs-sm fw-semibold mb-0\">Jenny Wilson</h6>\n              <span class=\"fs-xs text-muted\">Marketing</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide h-auto pt-4\">\n        <figure class=\"d-flex flex-column h-100 px-2 px-sm-0 mb-0\">\n          <div class=\"card h-100 position-relative border-0 shadow-sm pt-4\">\n            <span class=\"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4\">\n              <i class=\"bx bxs-quote-left\"></i>\n            </span>\n            <blockquote class=\"card-body pb-3 mb-0\">\n              <p class=\"mb-0\">Vivamus iaculis facilisis pretium. Pellentesque vitae mi odio. Donec imperdiet pellentesque ipsum quis pharetra. Nullam dolor sem.</p>\n            </blockquote>\n            <div class=\"card-footer border-0 text-nowrap pt-0\">\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bxs-star text-warning\"></i>\n              <i class=\"bx bx-star text-muted opacity-75\"></i>\n            </div>\n          </div>\n          <figcaption class=\"d-flex align-items-center ps-4 pt-4\">\n            <img src=\"assets/img/avatar/07.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Cameron Williamson\">\n            <div class=\"ps-3\">\n              <h6 class=\"fs-sm fw-semibold mb-0\">Cameron Williamson</h6>\n              <span class=\"fs-xs text-muted\">Illustrator</span>\n            </div>\n          </figcaption>\n        </figure>\n      </div>\n    </div>\n\n    <!-- Pagination (bullets) -->\n    <div class=\"swiper-pagination position-relative pt-1 pt-sm-3 mt-5\"></div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Testimonials slider: Style 4 */}
        <section id={"testimonials-slider-4"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Testimonials slider: Style 4</h2>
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
              <div className={"row"}>
                <div className={"col-md-8"}>
                  <div className={"card border-0 shadow-sm p-4 p-xxl-5 mb-4 me-xxl-4"}>
                    <div className={"pb-4 mb-2"}>
                      <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none"}>
                        <i className={"bx bxs-quote-left"}></i>
                      </span>
                    </div>      
                    <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                      \"spaceBetween\": 24,\n                      \"pager\": true,\n                      \"loop\": true,\n                      \"tabs\": true,\n                      \"navigation\": {\n                        \"prevEl\": \".page-prev\",\n                        \"nextEl\": \".page-next\"\n                      }\n                    }"}>
                      <div className={"swiper-wrapper"}>
                        <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-4"}>
                          <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                            <blockquote className={"card-body p-0 mb-0"}>
                              <p className={"fs-lg mb-0"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa. Tortor ullamcorper lacus. Pellentesque lectus adipiscing aenean volutpat tortor habitant.</p>
                            </blockquote>
                            <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                              <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                                <img src={"/assets/img/avatar/01.jpg"} width={48} className={"rounded-circle"} alt={"Ralph Edwards"} />
                                <div className={"ps-3"}>
                                  <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                                  <span className={"fs-sm text-muted"}>Head of Marketing</span>
                                </div>
                              </div>
                              <img src={"/assets/img/brands/01.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                            </figcaption>
                          </figure>
                        </div>
                        <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-5"}>
                          <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                            <blockquote className={"card-body p-0 mb-0"}>
                              <p className={"fs-lg mb-0"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet. Nascetur lobortis diam, duis orci.</p>
                            </blockquote>
                            <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                              <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                                <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                                <div className={"ps-3"}>
                                  <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                                  <span className={"fs-sm text-muted"}>Strategic Advisor</span>
                                </div>
                              </div>
                              <img src={"/assets/img/brands/02.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                            </figcaption>
                          </figure>
                        </div>
                        <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-6"}>
                          <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                            <blockquote className={"card-body p-0 mb-0"}>
                              <p className={"fs-lg mb-0"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar. In ac fermentum sit in orci.</p>
                            </blockquote>
                            <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                              <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                                <img src={"/assets/img/avatar/05.jpg"} width={48} className={"rounded-circle"} alt={"Darrell Steward"} />
                                <div className={"ps-3"}>
                                  <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                                  <span className={"fs-sm text-muted"}>Project Manager</span>
                                </div>
                              </div>
                              <img src={"/assets/img/brands/04.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                            </figcaption>
                          </figure>
                        </div>
                      </div>
                    </div>        
                  </div>
                  <nav className={"pagination d-flex justify-content-center justify-content-md-start"}>
                    <div className={"page-item me-2"}>
                      <a className={"page-link page-prev btn-icon btn-sm"} href={"#"} aria-label={"Previous"}>
                        <i className={"bx bx-chevron-left"}></i>
                      </a>
                    </div>
                    <ul className={"list-unstyled d-flex justify-content-center w-auto mb-0"}></ul>
                    <div className={"page-item ms-2"}>
                      <a className={"page-link page-next btn-icon btn-sm"} href={"#"} aria-label={"Next"}>
                        <i className={"bx bx-chevron-right"}></i>
                      </a>
                    </div>
                  </nav>
                </div>
                <div className={"col-md-4 d-none d-md-block"}>
                  <div className={"swiper-tabs"}>
                    <div id={"author-4"} className={"card bg-transparent border-0 swiper-tab active"}>
                      <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/01.jpg)" }}></div>
                      <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                        <img src={"/assets/img/brands/01.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                        <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                          <span className={"fs-sm text-muted"}>Head of Marketing <span className={"d-xl-none d-inline"}>at Lorem Ltd.</span></span>
                        </div>
                      </div>
                    </div>
                    <div id={"author-5"} className={"card bg-transparent border-0 swiper-tab"}>
                      <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/02.jpg)" }}></div>
                      <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                        <img src={"/assets/img/brands/02.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                        <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                          <span className={"fs-sm text-muted"}>Strategic Advisor <span className={"d-xl-none d-inline"}>at Company LLC</span></span>
                        </div>
                      </div>
                    </div>
                    <div id={"author-6"} className={"card bg-transparent border-0 swiper-tab"}>
                      <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/03.jpg)" }}></div>
                      <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                        <img src={"/assets/img/brands/04.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                        <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                          <span className={"fs-sm text-muted"}>Project Manager <span className={"d-xl-none d-inline"}>at Ipsum Ltd.</span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html10"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Testimonials slider: Style 4. Should be placed inside .container -->\n<div class=\"row\">\n  <div class=\"col-md-8\">\n    <div class=\"card border-0 shadow-sm p-4 p-xxl-5 mb-4 me-xxl-4\">\n\n      <!-- Quotation mark -->\n      <div class=\"pb-4 mb-2\">\n        <span class=\"btn btn-icon btn-primary btn-lg shadow-primary pe-none\">\n          <i class=\"bx bxs-quote-left\"></i>\n        </span>\n      </div>   \n      \n      <!-- Slider -->\n      <div class=\"swiper mx-0 mb-md-n2 mb-xxl-n3\" data-swiper-options='{\n        \"spaceBetween\": 24,\n        \"pager\": true,\n        \"loop\": true,\n        \"tabs\": true,\n        \"navigation\": {\n          \"prevEl\": \".page-prev\",\n          \"nextEl\": \".page-next\"\n        }\n      }'>\n        <div class=\"swiper-wrapper\">\n\n          <!-- Item -->\n          <div class=\"swiper-slide h-auto\" data-swiper-tab=\"#author-1\">\n            <figure class=\"card h-100 position-relative border-0 bg-transparent\">\n              <blockquote class=\"card-body p-0 mb-0\">\n                <p class=\"fs-lg mb-0\">Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa. Tortor ullamcorper lacus. Pellentesque lectus adipiscing aenean volutpat tortor habitant.</p>\n              </blockquote>\n              <figcaption class=\"card-footer border-0 d-sm-flex d-md-none w-100 pb-2\">\n                <div class=\"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2\">\n                  <img src=\"assets/img/avatar/01.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Ralph Edwards\">\n                  <div class=\"ps-3\">\n                    <h5 class=\"fw-semibold lh-base mb-0\">Ralph Edwards</h5>\n                    <span class=\"fs-sm text-muted\">Head of Marketing</span>\n                  </div>\n                </div>\n                <img src=\"assets/img/brands/01.svg\" width=\"160\" class=\"d-block mt-2 ms-5 mt-sm-0 ms-sm-0\" alt=\"Company logo\">\n              </figcaption>\n            </figure>\n          </div>\n\n          <!-- Item -->\n          <div class=\"swiper-slide h-auto\" data-swiper-tab=\"#author-2\">\n            <figure class=\"card h-100 position-relative border-0 bg-transparent\">\n              <blockquote class=\"card-body p-0 mb-0\">\n                <p class=\"fs-lg mb-0\">Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet. Nascetur lobortis diam, duis orci.</p>\n              </blockquote>\n              <figcaption class=\"card-footer border-0 d-sm-flex d-md-none w-100 pb-2\">\n                <div class=\"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2\">\n                  <img src=\"assets/img/avatar/06.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Annette Black\">\n                  <div class=\"ps-3\">\n                    <h5 class=\"fw-semibold lh-base mb-0\">Annette Black</h5>\n                    <span class=\"fs-sm text-muted\">Strategic Advisor</span>\n                  </div>\n                </div>\n                <img src=\"assets/img/brands/02.svg\" width=\"160\" class=\"d-block mt-2 ms-5 mt-sm-0 ms-sm-0\" alt=\"Company logo\">\n              </figcaption>\n            </figure>\n          </div>\n\n          <!-- Item -->\n          <div class=\"swiper-slide h-auto\" data-swiper-tab=\"#author-3\">\n            <figure class=\"card h-100 position-relative border-0 bg-transparent\">\n              <blockquote class=\"card-body p-0 mb-0\">\n                <p class=\"fs-lg mb-0\">Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar. In ac fermentum sit in orci.</p>\n              </blockquote>\n              <figcaption class=\"card-footer border-0 d-sm-flex d-md-none w-100 pb-2\">\n                <div class=\"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2\">\n                  <img src=\"assets/img/avatar/05.jpg\" width=\"48\" class=\"rounded-circle\" alt=\"Darrell Steward\">\n                  <div class=\"ps-3\">\n                    <h5 class=\"fw-semibold lh-base mb-0\">Darrell Steward</h5>\n                    <span class=\"fs-sm text-muted\">Project Manager</span>\n                  </div>\n                </div>\n                <img src=\"assets/img/brands/04.svg\" width=\"160\" class=\"d-block mt-2 ms-5 mt-sm-0 ms-sm-0\" alt=\"Company logo\">\n              </figcaption>\n            </figure>\n          </div>\n        </div>\n      </div>        \n    </div>\n\n    <!-- Pagination (Pager) -->\n    <nav class=\"pagination d-flex justify-content-center justify-content-md-start\">\n      <div class=\"page-item me-2\">\n        <a class=\"page-link page-prev btn-icon btn-sm\" href=\"#\" aria-label=\"Previous\">\n          <i class=\"bx bx-chevron-left\"></i>\n        </a>\n      </div>\n      <ul class=\"list-unstyled d-flex justify-content-center w-auto mb-0\"></ul>\n      <div class=\"page-item ms-2\">\n        <a class=\"page-link page-next btn-icon btn-sm\" href=\"#\" aria-label=\"Next\">\n          <i class=\"bx bx-chevron-right\"></i>\n        </a>\n      </div>\n    </nav>\n  </div>\n  <div class=\"col-md-4 d-none d-md-block\">\n\n    <!-- Swiper tabs (Author images) -->\n    <div class=\"swiper-tabs\">\n\n      <!-- Author image 1 -->\n      <div id=\"author-1\" class=\"card bg-transparent border-0 swiper-tab active\">\n        <div class=\"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center\" style=\"background-image: url(assets/img/testimonials/01.jpg);\"></div>\n        <div class=\"card-footer d-flex w-100 border-0 pb-0\">\n          <img src=\"assets/img/brands/01.svg\" width=\"160\" class=\"d-none d-xl-block\" alt=\"Company logo\">\n          <div class=\"border-start-xl ps-xl-4 ms-xl-2\">\n            <h5 class=\"fw-semibold lh-base mb-0\">Ralph Edwards</h5>\n            <span class=\"fs-sm text-muted\">Head of Marketing <span class=\"d-xl-none d-inline\">at Lorem Ltd.</span></span>\n          </div>\n        </div>\n      </div>\n\n      <!-- Author image 2 -->\n      <div id=\"author-2\" class=\"card bg-transparent border-0 swiper-tab\">\n        <div class=\"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center\" style=\"background-image: url(assets/img/testimonials/02.jpg);\"></div>\n        <div class=\"card-footer d-flex w-100 border-0 pb-0\">\n          <img src=\"assets/img/brands/02.svg\" width=\"160\" class=\"d-none d-xl-block\" alt=\"Company logo\">\n          <div class=\"border-start-xl ps-xl-4 ms-xl-2\">\n            <h5 class=\"fw-semibold lh-base mb-0\">Annette Black</h5>\n            <span class=\"fs-sm text-muted\">Strategic Advisor <span class=\"d-xl-none d-inline\">at Company LLC</span></span>\n          </div>\n        </div>\n      </div>\n\n      <!-- Author image 3 -->\n      <div id=\"author-3\" class=\"card bg-transparent border-0 swiper-tab\">\n        <div class=\"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center\" style=\"background-image: url(assets/img/testimonials/03.jpg);\"></div>\n        <div class=\"card-footer d-flex w-100 border-0 pb-0\">\n          <img src=\"assets/img/brands/04.svg\" width=\"160\" class=\"d-none d-xl-block\" alt=\"Company logo\">\n          <div class=\"border-start-xl ps-xl-4 ms-xl-2\">\n            <h5 class=\"fw-semibold lh-base mb-0\">Darrell Steward</h5>\n            <span class=\"fs-sm text-muted\">Project Manager <span class=\"d-xl-none d-inline\">at Ipsum Ltd.</span></span>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>"}</code></pre>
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
          <a href={"#quotation"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Quotation</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#testimonial-1"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Testimonial: Style 1</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#testimonial-2"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Testimonial: Style 2</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#testimonial-3"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Testimonial: Style 3</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#review-1"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Review: Style 1</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#review-2"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Review: Style 2</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#testimonials-slider-1"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Testimonials slider: Style 1</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#testimonials-slider-2"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Testimonials slider: Style 2</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#testimonials-slider-3"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Testimonials slider: Style 3</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#testimonials-slider-4"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Testimonials slider: Style 4</a>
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
