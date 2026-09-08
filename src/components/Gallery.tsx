import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/gallery.html. Original HTML was not modified. */
export default function Gallery(): JSX.Element {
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
                <a href={"gallery.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Gallery (Lightbox)</a>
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
            <h1 className={"pb-1"}>Gallery (Lightbox)</h1>
            <p className={"text-muted fs-lg mb-2"}>JavaScript based lightbox component for presenting various types of media.</p>
          </div>
          <span className={"badge bg-warning mb-2"}>Silicon component</span>
        </div>

        {/* Info alert */}
        <div className={"alert alert-info mt-5 mb-n1 mb-lg-0"} role={"alert"}>
          <div className={"d-flex"}>
            <i className={"bx bx-info-circle lead me-2 me-sm-3"}></i>
            <div className={"text-break"}>
              <p className={"mb-2"}>Gallery component relies on 3rd party plugin. Make sure to link to <strong>Light Gallery css and js</strong> files in your document: <strong>assets/vendor/lightgallery/css/lightgallery-bundle.min.css</strong> and <strong>assets/vendor/lightgallery/lightgallery.min.js</strong>. If you need extra features like zooming, fullscreen view or video you need to include additional plugins:</p>
              <ul className={"mb-3"}>
                <li><strong>assets/vendor/lightgallery/plugins/fullscreen/lg-fullscreen.min.js</strong></li>
                <li><strong>assets/vendor/lightgallery/plugins/zoom/lg-zoom.min.js</strong></li>
                <li><strong>assets/vendor/lightgallery/plugins/video/lg-video.min.js</strong></li>
                <li><strong>assets/vendor/lightgallery/plugins/thumbnail/lg-thumbnail.min.js</strong></li>
              </ul>
              <p>For Carousel example you will need Swiper plugin css and js linked to your document: <strong>assets/vendor/swiper/swiper-bundle.min.css</strong> and <strong>assets/vendor/swiper/swiper-bundle.min.js</strong>.</p>
              <p className={"mb-2"}>Use this page as a reference.</p>
            </div>
          </div>
        </div>
        

        {/* Media: Image */}
        <section id={"gallery-image"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Media: Image</h2>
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
              <div className={"gallery"} style={{ "maxWidth": "416px" }}>
                <a href={"/assets/img/portfolio/courses/08.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"text-light\">Gallery image caption</h6>"}>
                  <img src={"/assets/img/portfolio/courses/08.jpg"} alt={"Gallery thumbnail"} />
                  <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Image gallery -->\n<div class=\"gallery\">\n  <a href=\"assets/img/portfolio/courses/08.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"text-light\">Gallery image caption</h6>'>\n    <img src=\"assets/img/portfolio/courses/08.jpg\" alt=\"Gallery thumbnail\">\n    <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption</div>\n  </a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Media: Video */}
        <section id={"gallery-video"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Media: Video</h2>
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
              <div className={"gallery"} data-video={"true"} style={{ "maxWidth": "416px" }}>
                <a href={"https://www.youtube.com/watch?v=8KaJRw-rfn8"} className={"gallery-item video-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery video caption</h6>"}>
                  <img src={"/assets/img/portfolio/courses/01.jpg"} alt={"Gallery thumbnail"} />
                  <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery video caption</div>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Video gallery -->\n<div class=\"gallery\" data-video=\"true\">\n  <a href=\"https://www.youtube.com/watch?v=8KaJRw-rfn8\" class=\"gallery-item video-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery video caption</h6>'>\n    <img src=\"assets/img/portfolio/courses/01.jpg\" alt=\"Gallery thumbnail\">\n    <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery video caption</div>\n  </a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Media: Iframe (Google map) */}
        <section id={"gallery-iframe"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Media: Iframe (Google map)</h2>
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
              <div className={"gallery"} style={{ "maxWidth": "416px" }}>
                <a href={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.91476818218!2d-74.11976253858133!3d40.69740344296443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sua!4v1568574342685!5m2!1sen!2sua"} data-iframe={"true"} className={"gallery-item rounded-2"} data-sub-html={"<h6 class=\"fs-sm text-light\">Google map embed</h6>"}>
                  <img src={"/assets/img/portfolio/courses/map.jpg"} alt={"Gallery thumbnail"} />
                  <div className={"gallery-item-caption fs-sm fw-medium"}>Google map embed</div>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Iframe (Google map) -->\n<div class=\"gallery\">\n  <a href=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.91476818218!2d-74.11976253858133!3d40.69740344296443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sua!4v1568574342685!5m2!1sen!2sua\" data-iframe=\"true\" class=\"gallery-item rounded-2\" data-sub-html='<h6 class=\"fs-sm text-light\">Google map embed</h6>'>\n    <img src=\"assets/img/portfolio/courses/map.jpg\" alt=\"Gallery thumbnail\">\n    <div class=\"gallery-item-caption fs-sm fw-medium\">Google map embed</div>\n  </a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Permanent hover state */}
        <section id={"gallery-hover"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Permanent hover state</h2>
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
              <div className={"gallery"} data-video={"true"} style={{ "maxWidth": "526px" }}>
                <a href={"https://www.youtube.com/watch?v=zPo5ZaH6sW8"} className={"gallery-item video-item is-hovered rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Silicon Inc. Showreel by Marvin McKinney</h6>"}>
                  <img src={"/assets/img/about/gallery/01.jpg"} alt={"Gallery thumbnail"} />
                  <div className={"gallery-item-caption p-4"}>
                    <h4 className={"text-light mb-1"}>Silicon Inc.</h4>
                    <p className={"mb-0"}>Showreel by Marvin McKinney</p>
                  </div>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Permanent hover state -->\n<div class=\"gallery\" data-video=\"true\">\n  <a href=\"https://www.youtube.com/watch?v=zPo5ZaH6sW8\" class=\"gallery-item video-item is-hovered rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Silicon Inc. Showreel by Marvin McKinney</h6>'>\n    <img src=\"assets/img/about/gallery/01.jpg\" alt=\"Gallery thumbnail\">\n    <div class=\"gallery-item-caption p-4\">\n      <h4 class=\"text-light mb-1\">Silicon Inc.</h4>\n      <p class=\"mb-0\">Showreel by Marvin McKinney</p>\n    </div>\n  </a>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Grid with gutters */}
        <section id={"gallery-grid-gutters"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Grid with gutters</h2>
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
              <div className={"gallery row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-2 row-cols-xl-3 g-4"} data-video={"true"}>
                <div className={"col"}>
                  <a href={"/assets/img/portfolio/courses/02.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/02.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
                <div className={"col"}>
                  <a href={"https://www.youtube.com/watch?v=8KaJRw-rfn8"} className={"gallery-item video-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/01.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery video caption</div>
                  </a>
                </div>
                <div className={"col"}>
                  <a href={"/assets/img/portfolio/courses/03.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/03.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
                <div className={"col"}>
                  <a href={"/assets/img/portfolio/courses/08.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/08.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
                <div className={"col"}>
                  <a href={"/assets/img/portfolio/courses/07.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/07.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
                <div className={"col"}>
                  <a href={"/assets/img/portfolio/courses/06.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/06.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html5"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Gallery grid with gutters -->\n<div class=\"gallery row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4\" data-video=\"true\">\n\n  <!-- Item -->\n  <div class=\"col\">\n    <a href=\"assets/img/portfolio/courses/02.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n      <img src=\"assets/img/portfolio/courses/02.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption</div>\n    </a>\n  </div>\n\n  <!-- Item -->\n  <div class=\"col\">\n    <a href=\"https://www.youtube.com/watch?v=8KaJRw-rfn8\" class=\"gallery-item video-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n      <img src=\"assets/img/portfolio/courses/01.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery video caption</div>\n    </a>\n  </div>\n\n  <!-- Add as many items as you need -->\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Grid no gutters */}
        <section id={"gallery-grid-nogutters"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Grid no gutters</h2>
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
              <div className={"gallery row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-2 row-cols-xl-3 g-0"} data-video={"true"}>
                <div className={"col border border-light"}>
                  <a href={"/assets/img/portfolio/courses/02.jpg"} className={"gallery-item"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/02.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
                <div className={"col border border-light"}>
                  <a href={"https://www.youtube.com/watch?v=8KaJRw-rfn8"} className={"gallery-item video-item"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/01.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery video caption</div>
                  </a>
                </div>
                <div className={"col border border-light"}>
                  <a href={"/assets/img/portfolio/courses/03.jpg"} className={"gallery-item"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/03.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
                <div className={"col border border-light"}>
                  <a href={"/assets/img/portfolio/courses/08.jpg"} className={"gallery-item"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/08.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
                <div className={"col border border-light"}>
                  <a href={"/assets/img/portfolio/courses/07.jpg"} className={"gallery-item"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/07.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
                <div className={"col border border-light"}>
                  <a href={"/assets/img/portfolio/courses/06.jpg"} className={"gallery-item"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                    <img src={"/assets/img/portfolio/courses/06.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                  </a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html6"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Gallery grid no gutters -->\n<div class=\"gallery row row-cols-1 row-cols-sm-2 row-cols-md-3 g-0\" data-video=\"true\">\n\n  <!-- Item -->\n  <div class=\"col border border-light\">\n    <a href=\"assets/img/portfolio/courses/02.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n      <img src=\"assets/img/portfolio/courses/02.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption</div>\n    </a>\n  </div>\n\n  <!-- Item -->\n  <div class=\"col border border-light\">\n    <a href=\"https://www.youtube.com/watch?v=8KaJRw-rfn8\" class=\"gallery-item video-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n      <img src=\"assets/img/portfolio/courses/01.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery video caption</div>\n    </a>\n  </div>\n\n  <!-- Add as many items as you need -->\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Inside card */}
        <section id={"gallery-card"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Inside card</h2>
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
              <div className={"card gallery"} style={{ "maxWidth": "418px" }}>
                <a href={"/assets/img/portfolio/courses/03.jpg"} className={"gallery-item card-img-top"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                  <img src={"/assets/img/portfolio/courses/03.jpg"} alt={"Gallery thumbnail"} />
                </a>
                <div className={"card-body"}>
                  <h5 className={"card-title"}>Card with gallery thumbnail</h5>
                  <p className={"card-text fs-sm text-muted"}>Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                  <a href={"#"} className={"btn btn-sm btn-primary"}>Go somewhere</a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html7"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Gallery inside card -->\n<div class=\"card gallery\">\n  <a href=\"assets/img/portfolio/courses/03.jpg\" class=\"gallery-item card-img-top\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n    <img src=\"assets/img/portfolio/courses/03.jpg\" alt=\"Gallery thumbnail\">\n  </a>\n  <div class=\"card-body\">\n    <h5 class=\"card-title\">Card with gallery thumbnail</h5>\n    <p class=\"card-text fs-sm text-muted\">Some quick example text to build on the card title and make up the bulk of the card's content.</p>\n    <a href=\"#\" class=\"btn btn-sm btn-primary\">Go somewhere</a>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Inside carousel */}
        <section id={"gallery-carousel"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Inside carousel</h2>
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
              <div className={"position-relative px-md-5"}>
                <button type={"button"} id={"prev"} className={"btn btn-prev btn-icon btn-sm position-absolute top-50 translate-middle-y start-0 d-none d-md-inline-flex mt-n4"} aria-label={"Previous"}>
                  <i className={"bx bx-chevron-left"}></i>
                </button>
                <button type={"button"} id={"next"} className={"btn btn-next btn-icon btn-sm position-absolute top-50 translate-middle-y end-0 d-none d-md-inline-flex mt-n4"} aria-label={"Next"}>
                  <i className={"bx bx-chevron-right"}></i>
                </button>
                <div className={"swiper swiper-nav-onhover pt-1"} data-swiper-options={"{\n                  \"slidesPerView\": 1,\n                  \"spaceBetween\": 20,\n                  \"loop\": true,\n                  \"pagination\": {\n                    \"el\": \".swiper-pagination\",\n                    \"clickable\": true\n                  },\n                  \"navigation\": {\n                    \"prevEl\": \"#prev\",\n                    \"nextEl\": \"#next\"\n                  },\n                  \"breakpoints\": {\n                    \"500\": {\n                      \"slidesPerView\": 2,\n                      \"spaceBetween\": 16\n                    },\n                    \"1200\": {\n                      \"slidesPerView\": 2,\n                      \"spaceBetween\": 16\n                    },\n                    \"1650\": {\n                      \"slidesPerView\": 3,\n                      \"spaceBetween\": 24\n                    }\n                  }\n                }"}>
                  <div className={"swiper-wrapper gallery"} data-video={"true"}>
                    <div className={"swiper-slide"}>
                      <a href={"/assets/img/portfolio/courses/08.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                        <img src={"/assets/img/portfolio/courses/08.jpg"} alt={"Gallery thumbnail"} />
                        <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                      </a>    
                    </div>
                    <div className={"swiper-slide"}>
                      <a href={"https://www.youtube.com/watch?v=8KaJRw-rfn8"} className={"gallery-item video-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                        <img src={"/assets/img/portfolio/courses/01.jpg"} alt={"Gallery thumbnail"} />
                        <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery video caption</div>
                      </a>
                    </div>
                    <div className={"swiper-slide"}>
                      <a href={"/assets/img/portfolio/courses/03.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                        <img src={"/assets/img/portfolio/courses/03.jpg"} alt={"Gallery thumbnail"} />
                        <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                      </a>
                    </div>
                    <div className={"swiper-slide"}>
                      <a href={"/assets/img/portfolio/courses/07.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption</h6>"}>
                        <img src={"/assets/img/portfolio/courses/07.jpg"} alt={"Gallery thumbnail"} />
                        <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption</div>
                      </a>
                    </div>
                  </div>
                  <div className={"swiper-pagination position-relative pt-3 pt-sm-4 mt-4"}></div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html8"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Gallery inside carousel -->\n<div class=\"position-relative px-md-5\">\n  <button type=\"button\" id=\"prev\" class=\"btn btn-prev btn-icon btn-sm position-absolute top-50 translate-middle-y start-0 d-none d-md-inline-flex mt-n4\" aria-label=\"Previous\">\n    <i class=\"bx bx-chevron-left\"></i>\n  </button>\n  <button type=\"button\" id=\"next\" class=\"btn btn-next btn-icon btn-sm position-absolute top-50 translate-middle-y end-0 d-none d-md-inline-flex mt-n4\" aria-label=\"Next\">\n    <i class=\"bx bx-chevron-right\"></i>\n  </button>\n  <div class=\"swiper pt-1\" data-swiper-options='{\n    \"slidesPerView\": 1,\n    \"spaceBetween\": 20,\n    \"loop\": true,\n    \"pagination\": {\n      \"el\": \".swiper-pagination\",\n      \"clickable\": true\n    },\n    \"navigation\": {\n      \"prevEl\": \"#prev\",\n      \"nextEl\": \"#next\"\n    },\n    \"breakpoints\": {\n      \"500\": {\n        \"slidesPerView\": 2,\n        \"spaceBetween\": 16\n      },\n      \"700\": {\n        \"slidesPerView\": 2,\n        \"spaceBetween\": 24\n      },\n      \"1000\": {\n        \"slidesPerView\": 3,\n        \"spaceBetween\": 24\n      }\n    }\n  }'>\n    <div class=\"swiper-wrapper gallery\" data-video=\"true\">\n\n      <!-- Item -->\n      <div class=\"swiper-slide\">\n        <a href=\"assets/img/portfolio/courses/08.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n          <img src=\"assets/img/portfolio/courses/08.jpg\" alt=\"Gallery thumbnail\">\n          <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption</div>\n        </a>    \n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide\">\n        <a href=\"https://www.youtube.com/watch?v=8KaJRw-rfn8\" class=\"gallery-item video-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n          <img src=\"assets/img/portfolio/courses/01.jpg\" alt=\"Gallery thumbnail\">\n          <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery video caption</div>\n        </a>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide\">\n        <a href=\"assets/img/portfolio/courses/03.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n          <img src=\"assets/img/portfolio/courses/03.jpg\" alt=\"Gallery thumbnail\">\n          <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption</div>\n        </a>\n      </div>\n\n      <!-- Item -->\n      <div class=\"swiper-slide\">\n        <a href=\"assets/img/portfolio/courses/07.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption</h6>'>\n          <img src=\"assets/img/portfolio/courses/07.jpg\" alt=\"Gallery thumbnail\">\n          <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption</div>\n        </a>\n      </div>\n    </div>\n    <div class=\"swiper-pagination position-relative pt-3 pt-sm-4 mt-4\"></div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Thumbnails */}
        <section id={"gallery-thumbnails"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Thumbnails</h2>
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
              <div className={"gallery row g-4"} data-thumbnails={"true"}>
                <div className={"col-md-5"}>
                  <a href={"/assets/img/about/gallery/01.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption 1</h6>"}>
                    <img src={"/assets/img/about/gallery/01.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption 1</div>
                  </a>
                </div>
                <div className={"col-md-3 col-sm-5"}>
                  <a href={"/assets/img/about/gallery/02.jpg"} className={"gallery-item rounded-3 mb-4"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption 2</h6>"}>
                    <img src={"/assets/img/about/gallery/02.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption 2</div>
                  </a>
                  <a href={"/assets/img/about/gallery/03.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption 3</h6>"}>
                    <img src={"/assets/img/about/gallery/03.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption 3</div>
                  </a>
                </div>
                <div className={"col-md-4 col-sm-7"}>
                  <a href={"/assets/img/about/gallery/04.jpg"} className={"gallery-item rounded-3 mb-4"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption 4</h6>"}>
                    <img src={"/assets/img/about/gallery/04.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption 4</div>
                  </a>
                  <a href={"/assets/img/about/gallery/05.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Gallery image caption 5</h6>"}>
                    <img src={"/assets/img/about/gallery/05.jpg"} alt={"Gallery thumbnail"} />
                    <div className={"gallery-item-caption fs-sm fw-medium"}>Gallery image caption 5</div>
                  </a>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html9"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Gallery with thumbnails -->\n<div class=\"gallery row g-4\" data-thumbnails=\"true\">\n\n  <!-- Item -->\n  <div class=\"col-md-5\">\n    <a href=\"assets/img/about/gallery/01.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption 1</h6>'>\n      <img src=\"assets/img/about/gallery/01.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption 1</div>\n    </a>\n  </div>\n\n  <div class=\"col-md-3 col-sm-5\">\n\n    <!-- Item -->\n    <a href=\"assets/img/about/gallery/02.jpg\" class=\"gallery-item rounded-3 mb-4\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption 2</h6>'>\n      <img src=\"assets/img/about/gallery/02.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption 2</div>\n    </a>\n\n    <!-- Item -->\n    <a href=\"assets/img/about/gallery/03.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption 3</h6>'>\n      <img src=\"assets/img/about/gallery/03.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption 3</div>\n    </a>\n  </div>\n\n  <div class=\"col-md-4 col-sm-7\">\n\n    <!-- Item -->\n    <a href=\"assets/img/about/gallery/04.jpg\" class=\"gallery-item rounded-3 mb-4\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption 4</h6>'>\n      <img src=\"assets/img/about/gallery/04.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption 4</div>\n    </a>\n\n    <!-- Item -->\n    <a href=\"assets/img/about/gallery/05.jpg\" class=\"gallery-item rounded-3\" data-sub-html='<h6 class=\"fs-sm text-light\">Gallery image caption 5</h6>'>\n      <img src=\"assets/img/about/gallery/05.jpg\" alt=\"Gallery thumbnail\">\n      <div class=\"gallery-item-caption fs-sm fw-medium\">Gallery image caption 5</div>\n    </a>\n  </div>\n</div>"}</code></pre>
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
          <a href={"#gallery-image"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Media: Image</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gallery-video"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Media: Video</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gallery-iframe"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Media: Iframe (Google map)</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gallery-hover"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Permanent hover state</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gallery-grid-gutters"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Grid with gutters</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gallery-grid-nogutters"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Grid no gutters</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gallery-card"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Inside card</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gallery-carousel"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Inside carousel</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#gallery-thumbnails"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Thumbnails</a>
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
