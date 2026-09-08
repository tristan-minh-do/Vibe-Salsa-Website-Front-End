import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/modal.html. Original HTML was not modified. */
export default function Modal(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .example-modal .modal {\n        display: block;\n        position: relative;\n        top: auto;\n        right: auto;\n        bottom: auto;\n        left: auto;\n        z-index: 1;\n      }\n    "}</style>


        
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
                <a href={"modal.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Modal</a>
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
            <h1 className={"pb-1"}>Modal</h1>
            <p className={"text-muted fs-lg mb-2"}>Add dialogs to your site for lightboxes, user notifications or custom content.</p>
          </div>
          <a href={"https://getbootstrap.com/docs/5.3/components/modal/"} className={"btn btn-link px-0"} target={"_blank"} rel={"noopener"}>
            Bootstrap docs
            <i className={"bx bx-link-external fs-lg ms-2"}></i>
          </a>
        </div>


        {/* Small modal */}
        <div className={"modal fade"} id={"modalSmall"} tabIndex={-1} role={"dialog"}>
          <div className={"modal-dialog modal-sm"} role={"document"}>
            <div className={"modal-content"}>
              <div className={"modal-header"}>
                <h5 className={"modal-title"}>Modal title</h5>
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
              </div>
              <div className={"modal-body"}>
                <p>...</p>
              </div>
            </div>
          </div>
        </div>

        {/* Default modal */}
        <div className={"modal fade"} id={"modalDefault"} tabIndex={-1} role={"dialog"}>
          <div className={"modal-dialog"} role={"document"}>
            <div className={"modal-content"}>
              <div className={"modal-header"}>
                <h5 className={"modal-title"}>Modal title</h5>
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
              </div>
              <div className={"modal-body"}>
                <p>Modal body text goes here.</p>
              </div>
              <div className={"modal-footer"}>
                <button className={"btn btn-secondary btn-sm"} type={"button"} data-bs-dismiss={"modal"}>Close</button>
                <button className={"btn btn-primary btn-sm"} type={"button"}>Save changes</button>
              </div>
            </div>
          </div>
        </div>

        {/* Large modal */}
        <div className={"modal fade"} id={"modalLarge"} tabIndex={-1} role={"dialog"}>
          <div className={"modal-dialog modal-lg"} role={"document"}>
            <div className={"modal-content"}>
              <div className={"modal-header"}>
                <h5 className={"modal-title"}>Modal title</h5>
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
              </div>
              <div className={"modal-body"}>
                <p>Modal body text goes here.</p>
              </div>
              <div className={"modal-footer"}>
                <button className={"btn btn-secondary btn-sm"} type={"button"} data-bs-dismiss={"modal"}>Close</button>
                <button className={"btn btn-primary btn-sm"} type={"button"}>Save changes</button>
              </div>
            </div>
          </div>
        </div>

        {/* Extra large modal */}
        <div className={"modal fade"} id={"modalXL"} tabIndex={-1} role={"dialog"}>
          <div className={"modal-dialog modal-xl"} role={"document"}>
            <div className={"modal-content"}>
              <div className={"modal-header"}>
                <h5 className={"modal-title"}>Modal title</h5>
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
              </div>
              <div className={"modal-body"}>
                <p>Modal body text goes here.</p>
              </div>
              <div className={"modal-footer"}>
                <button className={"btn btn-secondary btn-sm"} type={"button"} data-bs-dismiss={"modal"}>Close</button>
                <button className={"btn btn-primary btn-sm"} type={"button"}>Save changes</button>
              </div>
            </div>
          </div>
        </div>

        {/* Long modal */}
        <div className={"modal fade"} id={"modalLong"} tabIndex={-1} role={"dialog"}>
          <div className={"modal-dialog"} role={"document"}>
            <div className={"modal-content"}>
              <div className={"modal-header"}>
                <h5 className={"modal-title"}>Modal title</h5>
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
              </div>
              <div className={"modal-body"}>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
              </div>
              <div className={"modal-footer"}>
                <button className={"btn btn-secondary btn-sm"} type={"button"} data-bs-dismiss={"modal"}>Close</button>
                <button className={"btn btn-primary btn-sm"} type={"button"}>Save changes</button>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling content */}
        <div className={"modal fade"} id={"modalScroll"} tabIndex={-1} role={"dialog"}>
          <div className={"modal-dialog modal-dialog-scrollable"} role={"document"}>
            <div className={"modal-content"}>
              <div className={"modal-header"}>
                <h5 className={"modal-title"}>Modal title</h5>
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
              </div>
              <div className={"modal-body"}>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
                <p>Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.</p>
                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
                <p>Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.</p>
              </div>
              <div className={"modal-footer"}>
                <button className={"btn btn-secondary btn-sm"} type={"button"} data-bs-dismiss={"modal"}>Close</button>
                <button className={"btn btn-primary btn-sm"} type={"button"}>Save changes</button>
              </div>
            </div>
          </div>
        </div>

        {/* Vertically centered modal */}
        <div className={"modal fade"} id={"modalCentered"} tabIndex={-1} role={"dialog"}>
          <div className={"modal-dialog modal-dialog-centered"} role={"document"}>
            <div className={"modal-content"}>
              <div className={"modal-header"}>
                <h5 className={"modal-title"}>Modal title</h5>
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
              </div>
              <div className={"modal-body"}>
                <p>Modal body text goes here.</p>
              </div>
              <div className={"modal-footer"}>
                <button className={"btn btn-secondary btn-sm"} type={"button"} data-bs-dismiss={"modal"}>Close</button>
                <button className={"btn btn-primary btn-sm"} type={"button"}>Save changes</button>
              </div>
            </div>
          </div>
        </div>

        {/* Full screen modal */}
        <div className={"modal fade"} id={"modalFullscreen"} tabIndex={-1} role={"dialog"}>
          <div className={"modal-dialog modal-fullscreen"} role={"document"}>
            <div className={"modal-content"}>
              <div className={"modal-header"}>
                <h5 className={"modal-title"}>Modal title</h5>
                <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
              </div>
              <div className={"modal-body"}>
                <p>Modal body text goes here.</p>
              </div>
              <div className={"modal-footer"}>
                <button className={"btn btn-secondary btn-sm"} type={"button"} data-bs-dismiss={"modal"}>Close</button>
                <button className={"btn btn-primary btn-sm"} type={"button"}>Save changes</button>
              </div>
            </div>
          </div>
        </div>
        

        {/* Modal markup */}
        <section id={"modal-markup"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Modal markup</h2>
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
              <div className={"example-modal"}>
                <div className={"modal"} tabIndex={-1} role={"dialog"}>
                  <div className={"modal-dialog"} role={"document"}>
                    <div className={"modal-content"}>
                      <div className={"modal-header"}>
                        <h5 className={"modal-title"}>Modal title</h5>
                        <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
                      </div>
                      <div className={"modal-body"}>
                        <p>Modal body text goes here.</p>
                      </div>
                      <div className={"modal-footer"}>
                        <button className={"btn btn-secondary btn-sm"} type={"button"} data-bs-dismiss={"modal"}>Close</button>
                        <button className={"btn btn-primary btn-sm"} type={"button"}>Save changes</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Modal markup -->\n<div class=\"modal\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-dialog\" role=\"document\">\n    <div class=\"modal-content\">\n      <div class=\"modal-header\">\n        <h5 class=\"modal-title\">Modal title</h5>\n        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>\n      </div>\n      <div class=\"modal-body\">\n        <p>Modal body text goes here.</p>\n      </div>\n      <div class=\"modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary btn-sm\" data-bs-dismiss=\"modal\">Close</button>\n        <button type=\"button\" class=\"btn btn-primary btn-sm\">Save changes</button>\n      </div>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Tabs and forms */}
        <section id={"modal-tabs-forms"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Tabs and forms</h2>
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
              <div className={"example-modal"}>
                <div className={"modal"} tabIndex={-1} role={"dialog"}>
                  <div className={"modal-dialog"} role={"document"}>
                    <div className={"modal-content"}>
                      <div className={"modal-header"}>
                        <ul className={"nav nav-tabs mb-0"} role={"tablist"}>
                          <li className={"nav-item fs-sm mb-0"}>
                            <a className={"nav-link active"} href={"#signin"} data-bs-toggle={"tab"} role={"tab"} aria-selected={"true"}>
                              <i className={"bx bx-lock-open fs-base me-2"}></i>
                              Sign in
                            </a>
                          </li>
                          <li className={"nav-item fs-sm mb-0"}>
                            <a className={"nav-link"} href={"#signup"} data-bs-toggle={"tab"} role={"tab"} aria-selected={"false"}>
                              <i className={"bx bx-user fs-base me-2"}></i>
                              Sign up
                            </a>
                          </li>
                        </ul>
                        <button className={"btn-close"} type={"button"} data-bs-dismiss={"modal"} aria-label={"Close"}></button>
                      </div>
                      <div className={"modal-body tab-content py-4"}>
                        <form className={"tab-pane fade show active"} autoComplete={"off"} id={"signin"}>
                          <div className={"mb-3"}>
                            <label className={"form-label"} htmlFor={"email1"}>Email address</label>
                            <input className={"form-control"} type={"email"} id={"email1"} placeholder={"johndoe@example.com"} />
                          </div>
                          <div className={"mb-3"}>
                            <label className={"form-label"} htmlFor={"pass1"}>Password</label>
                            <div className={"password-toggle"}>
                              <input className={"form-control"} type={"password"} id={"pass1"} />
                              <label className={"password-toggle-btn"}>
                                <input className={"password-toggle-check"} type={"checkbox"} /><span className={"password-toggle-indicator"}></span>
                              </label>
                            </div>
                          </div>
                          <div className={"mb-3 d-flex flex-wrap justify-content-between"}>
                            <div className={"form-check mb-2"}>
                              <input className={"form-check-input"} type={"checkbox"} id={"remember"} />
                              <label className={"form-check-label"} htmlFor={"remember"}>Remember me</label>
                            </div><a className={"fs-sm"} href={"#"}>Forgot password?</a>
                          </div>
                          <button className={"btn btn-primary d-block w-100"} type={"submit"}>Sign in</button>
                        </form>
                        <form className={"tab-pane fade"} autoComplete={"off"} id={"signup"}>
                          <div className={"mb-3"}>
                            <label className={"form-label"} htmlFor={"name"}>Full name</label>
                            <input className={"form-control"} type={"text"} id={"name"} placeholder={"John Doe"} />
                          </div>
                          <div className={"mb-3"}>
                            <label className={"form-label"} htmlFor={"email2"}>Email address</label>
                            <input className={"form-control"} type={"email"} id={"email2"} placeholder={"johndoe@example.com"} />
                          </div>
                          <div className={"mb-3"}>
                            <label className={"form-label"} htmlFor={"pass2"}>Password</label>
                            <div className={"password-toggle"}>
                              <input className={"form-control"} type={"password"} id={"pass2"} />
                              <label className={"password-toggle-btn"}>
                                <input className={"password-toggle-check"} type={"checkbox"} /><span className={"password-toggle-indicator"}></span>
                              </label>
                            </div>
                          </div>
                          <div className={"mb-4"}>
                            <label className={"form-label"} htmlFor={"pass3"}>Confirm password</label>
                            <div className={"password-toggle"}>
                              <input className={"form-control"} type={"password"} id={"pass3"} />
                              <label className={"password-toggle-btn"}>
                                <input className={"password-toggle-check"} type={"checkbox"} /><span className={"password-toggle-indicator"}></span>
                              </label>
                            </div>
                          </div>
                          <button className={"btn btn-primary d-block"} type={"submit"}>Sign up</button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Modal with tabs and forms -->\n<div class=\"modal\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-content\">\n\n    <!-- Modal header with nav tabs -->\n    <div class=\"modal-header\">\n      <ul class=\"nav nav-tabs mb-0\" role=\"tablist\">\n        <li class=\"nav-item fs-sm mb-0\">\n          <a class=\"nav-link active\" href=\"#signin\" data-bs-toggle=\"tab\" role=\"tab\" aria-selected=\"true\">\n            <i class=\"bx bx-lock-open fs-base me-2\"></i>\n            Sign in\n          </a>\n        </li>\n        <li class=\"nav-item fs-sm mb-0\">\n          <a class=\"nav-link\" href=\"#signup\" data-bs-toggle=\"tab\" role=\"tab\" aria-selected=\"false\">\n            <i class=\"bx bx-user fs-base me-2\"></i>\n            Sign up\n          </a>\n        </li>\n      </ul>\n      <button class=\"btn-close\" type=\"button\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>\n    </div>\n\n    <!-- Modal body with tab panes -->\n    <div class=\"modal-body tab-content py-4\">\n\n      <!-- Sign in form -->\n      <form class=\"tab-pane fade show active\" autocomplete=\"off\" id=\"signin\">\n        <div class=\"mb-3\">\n          <label class=\"form-label\" for=\"email1\">Email address</label>\n          <input class=\"form-control\" type=\"email\" id=\"email1\" placeholder=\"johndoe@example.com\">\n        </div>\n        <div class=\"mb-3\">\n          <label class=\"form-label\" for=\"pass1\">Password</label>\n          <div class=\"password-toggle\">\n            <input class=\"form-control\" type=\"password\" id=\"pass1\">\n            <label class=\"password-toggle-btn\">\n              <input class=\"password-toggle-check\" type=\"checkbox\"><span class=\"password-toggle-indicator\"></span>\n            </label>\n          </div>\n        </div>\n        <div class=\"mb-3 d-flex flex-wrap justify-content-between\">\n          <div class=\"form-check mb-2\">\n            <input class=\"form-check-input\" type=\"checkbox\" id=\"remember\">\n            <label class=\"form-check-label\" for=\"remember\">Remember me</label>\n          </div><a class=\"fs-sm\" href=\"#\">Forgot password?</a>\n        </div>\n        <button class=\"btn btn-primary d-block w-100\" type=\"submit\">Sign in</button>\n      </form>\n\n      <!-- Sign up form -->\n      <form class=\"tab-pane fade\" autocomplete=\"off\" id=\"signup\">\n        <div class=\"mb-3\">\n          <label class=\"form-label\" for=\"name\">Full name</label>\n          <input class=\"form-control\" type=\"text\" id=\"name\" placeholder=\"John Doe\">\n        </div>\n        <div class=\"mb-3\">\n          <label class=\"form-label\" for=\"email2\">Email address</label>\n          <input class=\"form-control\" type=\"email\" id=\"email2\" placeholder=\"johndoe@example.com\">\n        </div>\n        <div class=\"mb-3\">\n          <label class=\"form-label\" for=\"pass2\">Password</label>\n          <div class=\"password-toggle\">\n            <input class=\"form-control\" type=\"password\" id=\"pass2\">\n            <label class=\"password-toggle-btn\">\n              <input class=\"password-toggle-check\" type=\"checkbox\"><span class=\"password-toggle-indicator\"></span>\n            </label>\n          </div>\n        </div>\n        <div class=\"mb-4\">\n          <label class=\"form-label\" for=\"pass3\">Confirm password</label>\n          <div class=\"password-toggle\">\n            <input class=\"form-control\" type=\"password\" id=\"pass3\">\n            <label class=\"password-toggle-btn\">\n              <input class=\"password-toggle-check\" type=\"checkbox\"><span class=\"password-toggle-indicator\"></span>\n            </label>\n          </div>\n        </div>\n        <button class=\"btn btn-primary d-block\" type=\"submit\">Sign up</button>\n      </form>\n    </div>\n  </div>\n</div>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Live demo (Sizes) */}
        <section id={"modal-live-demo"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Live demo (Sizes)</h2>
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
              <button className={"btn btn-outline-secondary me-2 mb-3"} type={"button"} data-bs-toggle={"modal"} data-bs-target={"#modalSmall"}>Small modal</button>
              <button className={"btn btn-outline-secondary me-2 mb-3"} type={"button"} data-bs-toggle={"modal"} data-bs-target={"#modalDefault"}>Default modal</button>
              <button className={"btn btn-outline-secondary me-2 mb-3"} type={"button"} data-bs-toggle={"modal"} data-bs-target={"#modalLarge"}>Large modal</button>
              <button className={"btn btn-outline-secondary me-2 mb-3"} type={"button"} data-bs-toggle={"modal"} data-bs-target={"#modalXL"}>Extra large modal</button>
              <button className={"btn btn-outline-secondary me-2 mb-3"} type={"button"} data-bs-toggle={"modal"} data-bs-target={"#modalLong"}>Long modal</button>
              <button className={"btn btn-outline-secondary me-2 mb-3"} type={"button"} data-bs-toggle={"modal"} data-bs-target={"#modalScroll"}>Srolling content</button>
              <button className={"btn btn-outline-secondary me-2 mb-3"} type={"button"} data-bs-toggle={"modal"} data-bs-target={"#modalCentered"}>Vertically centered modal</button>
              <button className={"btn btn-outline-secondary mb-3"} type={"button"} data-bs-toggle={"modal"} data-bs-target={"#modalFullscreen"}>Full screen modal</button>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Launch modal button -->\n<button type=\"button\" class=\"btn btn-outline-secondary\" data-bs-toggle=\"modal\" data-bs-target=\"#modalId\">\n  Launch modal\n</button>\n\n<!-- Small modal -->\n<div class=\"modal fade\" id=\"modalId\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-dialog modal-sm\" role=\"document\">\n    <div class=\"modal-content\">\n      ...\n    </div>\n  </div>\n</div>\n\n<!-- Default modal -->\n<div class=\"modal fade\" id=\"modalId\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-dialog\" role=\"document\">\n    <div class=\"modal-content\">\n      ...\n    </div>\n  </div>\n</div>\n\n<!-- Large modal -->\n<div class=\"modal fade\" id=\"modalId\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-dialog modal-lg\" role=\"document\">\n    <div class=\"modal-content\">\n      ...\n    </div>\n  </div>\n</div>\n\n<!-- Extra large modal -->\n<div class=\"modal fade\" id=\"modalId\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-dialog modal-xl\" role=\"document\">\n    <div class=\"modal-content\">\n      ...\n    </div>\n  </div>\n</div>\n\n<!-- Modal with srolling content -->\n<div class=\"modal fade\" id=\"modalId\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-dialog modal-dialog-scrollable\" role=\"document\">\n    <div class=\"modal-content\">\n      ...\n    </div>\n  </div>\n</div>\n\n<!-- Vertically centered modal -->\n<div class=\"modal fade\" id=\"modalId\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-dialog modal-dialog-centered\" role=\"document\">\n    <div class=\"modal-content\">\n      ...\n    </div>\n  </div>\n</div>\n\n<!-- Full screen modal -->\n<div class=\"modal fade\" id=\"modalId\" tabindex=\"-1\" role=\"dialog\">\n  <div class=\"modal-dialog modal-fullscreen\" role=\"document\">\n    <div class=\"modal-content\">\n      ...\n    </div>\n  </div>\n</div>"}</code></pre>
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
          <a href={"#modal-markup"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Modal markup</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#modal-tabs-forms"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Tabs and forms</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#modal-live-demo"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Live demo (Sizes)</a>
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
