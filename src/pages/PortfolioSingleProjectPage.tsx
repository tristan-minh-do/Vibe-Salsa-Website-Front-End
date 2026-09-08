import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/portfolio-single-project.html. Original HTML was not modified. */
export default function PortfolioSingleProjectPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


    {/* Page loading spinner */}
    


    {/* Page wrapper for sticky footer */}
    {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
    <main className={"page-wrapper"}>


      {/* Navbar */}
      {/* Remove "navbar-sticky" class to make navigation bar scrollable with the page */}
      <header className={"header navbar navbar-expand-lg bg-light navbar-sticky"}>
        <div className={"container px-3"}>
          <a href={"landing-online-courses.html"} className={"navbar-brand pe-3"}>
            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
            Silicon
          </a>
          <div id={"navbarNav"} className={"offcanvas offcanvas-end"}>
            <div className={"offcanvas-header border-bottom"}>
              <h5 className={"offcanvas-title"}>Menu</h5>
              <button type={"button"} className={"btn-close"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
            </div>
            <div className={"offcanvas-body"}>
              <ul className={"navbar-nav me-auto mb-2 mb-lg-0"}>
                <li className={"nav-item dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Landings</a>
                  <div className={"dropdown-menu p-0"}>
                    <div className={"d-lg-flex"}>
                      <div className={"mega-dropdown-column d-flex justify-content-center align-items-center rounded-3 rounded-end-0 px-0"} style={{ "margin": "-1px", "backgroundColor": "#f3f6ff" }}>
                        <img src={"/assets/img/landings.jpg"} alt={"Landings"} />
                      </div>
                      <div className={"mega-dropdown-column pt-lg-3 pb-lg-4"} style={{ "--si-mega-dropdown-column-width": "15rem" } as CSSProperties}>
                        <ul className={"list-unstyled mb-0"}>
                          <li><a href={"index.html"} className={"dropdown-item"}>Template Intro Page</a></li>
                          <li><a href={"landing-mobile-app-showcase-v1.html"} className={"dropdown-item"}>Mobile App Showcase v.1</a></li>
                          <li><a href={"landing-mobile-app-showcase-v2.html"} className={"dropdown-item"}>Mobile App Showcase v.2</a></li>
                          <li><a href={"landing-mobile-app-showcase-v3.html"} className={"dropdown-item"}>Mobile App Showcase v.3<span className={"badge bg-success ms-2"}>New</span></a></li>
                          <li><a href={"landing-product.html"} className={"dropdown-item d-flex align-items-center"}>Product Landing</a></li>
                          <li><a href={"landing-saas-v1.html"} className={"dropdown-item"}>SaaS v.1</a></li>
                          <li><a href={"landing-saas-v2.html"} className={"dropdown-item"}>SaaS v.2</a></li>
                          <li><a href={"landing-saas-v3.html"} className={"dropdown-item"}>SaaS v.3</a></li>
                          <li><a href={"landing-saas-v4.html"} className={"dropdown-item"}>SaaS v.4</a></li>
                          <li><a href={"landing-saas-v5.html"} className={"dropdown-item"}>SaaS v.5<span className={"badge bg-success ms-2"}>New</span></a></li>
                        </ul>
                      </div>
                      <div className={"mega-dropdown-column pt-lg-3 pb-lg-4"}>
                        <ul className={"list-unstyled mb-0"}>
                          <li><a href={"landing-startup.html"} className={"dropdown-item d-flex align-items-center"}>Startup</a></li>
                          <li><a href={"landing-financial.html"} className={"dropdown-item"}>Financial Consulting</a></li>
                          <li><a href={"landing-online-courses.html"} className={"dropdown-item"}>Online Courses</a></li>
                          <li><a href={"landing-medical.html"} className={"dropdown-item"}>Medical</a></li>
                          <li><a href={"landing-software-dev-agency-v1.html"} className={"dropdown-item"}>Software Dev Agency v.1</a></li>
                          <li><a href={"landing-software-dev-agency-v2.html"} className={"dropdown-item"}>Software Dev Agency v.2</a></li>
                          <li><a href={"landing-software-dev-agency-v3.html"} className={"dropdown-item"}>Software Dev Agency v.3</a></li>
                          <li><a href={"landing-conference.html"} className={"dropdown-item"}>Conference</a></li>
                          <li><a href={"landing-digital-agency.html"} className={"dropdown-item"}>Digital Agency</a></li>
                          <li><a href={"landing-blog.html"} className={"dropdown-item"}>Blog Homepage</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"nav-item dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"}>Pages</a>
                  <div className={"dropdown-menu"}>
                    <div className={"d-lg-flex pt-lg-3"}>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"px-3 mb-2"}>About</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"about-v1.html"} className={"dropdown-item py-1"}>About v.1</a></li>
                          <li><a href={"about-v2.html"} className={"dropdown-item py-1"}>About v.2</a></li>
                          <li><a href={"about-v3.html"} className={"dropdown-item py-1"}>About v.3</a></li>
                        </ul>
                        <h6 className={"px-3 mb-2"}>Blog</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"blog-list-with-sidebar.html"} className={"dropdown-item py-1"}>List View with Sidebar</a></li>
                          <li><a href={"blog-grid-with-sidebar.html"} className={"dropdown-item py-1"}>Grid View with Sidebar</a></li>
                          <li><a href={"blog-list-no-sidebar.html"} className={"dropdown-item py-1"}>List View no Sidebar</a></li>
                          <li><a href={"blog-grid-no-sidebar.html"} className={"dropdown-item py-1"}>Grid View no Sidebar</a></li>
                          <li><a href={"blog-simple-feed.html"} className={"dropdown-item py-1"}>Simple Feed</a></li>
                          <li><a href={"blog-single.html"} className={"dropdown-item py-1"}>Single Post</a></li>
                          <li><a href={"blog-podcast.html"} className={"dropdown-item py-1"}>Podcast</a></li>
                        </ul>
                      </div>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"px-3 mb-2"}>Portfolio</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"portfolio-grid.html"} className={"dropdown-item py-1"}>Grid View</a></li>
                          <li><a href={"portfolio-list.html"} className={"dropdown-item py-1"}>List View</a></li>
                          <li><a href={"portfolio-slider.html"} className={"dropdown-item py-1"}>Slider View</a></li>
                          <li><a href={"portfolio-courses.html"} className={"dropdown-item py-1"}>Courses</a></li>
                          <li><a href={"portfolio-single-project.html"} className={"dropdown-item py-1"}>Single Project</a></li>
                          <li><a href={"portfolio-single-course.html"} className={"dropdown-item py-1"}>Single Course</a></li>
                        </ul>
                        <h6 className={"px-3 mb-2"}>Services</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"services-v1.html"} className={"dropdown-item py-1"}>Services v.1</a></li>
                          <li><a href={"services-v2.html"} className={"dropdown-item py-1"}>Services v.2</a></li>
                          <li><a href={"services-single-v1.html"} className={"dropdown-item py-1"}>Service Details v.1</a></li>
                          <li><a href={"services-single-v2.html"} className={"dropdown-item py-1"}>Service Details v.2</a></li>
                        </ul>
                      </div>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"px-3 mb-2"}>Pricing</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"pricing.html"} className={"dropdown-item py-1"}>Pricing Page</a></li>
                        </ul>
                        <h6 className={"px-3 mb-2"}>Contacts</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"contacts-v1.html"} className={"dropdown-item py-1"}>Contacts v.1</a></li>
                          <li><a href={"contacts-v2.html"} className={"dropdown-item py-1"}>Contacts v.2</a></li>
                          <li><a href={"contacts-v3.html"} className={"dropdown-item py-1"}>Contacts v.3</a></li>
                        </ul>
                        <h6 className={"px-3 mb-2"}>Specialty</h6>
                        <ul className={"list-unstyled"}>
                          <li><a href={"404-v1.html"} className={"dropdown-item py-1"}>404 Error v.1</a></li>
                          <li><a href={"404-v2.html"} className={"dropdown-item py-1"}>404 Error v.2</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"nav-item dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Account</a>
                  <ul className={"dropdown-menu"}>
                    <li><a href={"account-details.html"} className={"dropdown-item"}>Account Details</a></li>
                    <li><a href={"account-security.html"} className={"dropdown-item"}>Security</a></li>
                    <li><a href={"account-notifications.html"} className={"dropdown-item"}>Notifications</a></li>
                    <li><a href={"account-messages.html"} className={"dropdown-item"}>Messages</a></li>
                    <li><a href={"account-saved-items.html"} className={"dropdown-item"}>Saved Items</a></li>
                    <li><a href={"account-collections.html"} className={"dropdown-item"}>My Collections</a></li>
                    <li><a href={"account-payment.html"} className={"dropdown-item"}>Payment Details</a></li>
                    <li><a href={"account-signin.html"} className={"dropdown-item"}>Sign In</a></li>
                    <li><a href={"account-signup.html"} className={"dropdown-item"}>Sign Up</a></li>
                  </ul>
                </li>
                <li className={"nav-item"}>
                  <a href={"components/typography.html"} className={"nav-link"}>UI Kit</a>
                </li>
                <li className={"nav-item"}>
                  <a href={"docs/getting-started.html"} className={"nav-link"}>Docs</a>
                </li>
              </ul>
            </div>
            <div className={"offcanvas-header border-top"}>
              <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary w-100"} target={"_blank"} rel={"noopener"}>
                <i className={"bx bx-cart fs-4 lh-1 me-1"}></i>
                 Buy now
              </a>
            </div>      
          </div>
          <div className={"form-check form-switch mode-switch pe-lg-1 ms-auto me-4"} data-bs-toggle={"mode"}>
            <input type={"checkbox"} className={"form-check-input"} id={"theme-mode"} />
            <label className={"form-check-label d-none d-sm-block"} htmlFor={"theme-mode"}>Light</label>
            <label className={"form-check-label d-none d-sm-block"} htmlFor={"theme-mode"}>Dark</label>
          </div>
          <button type={"button"} className={"navbar-toggler"} data-bs-toggle={"offcanvas"} data-bs-target={"#navbarNav"} aria-controls={"navbarNav"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
            <span className={"navbar-toggler-icon"}></span>
          </button>
          <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary btn-sm fs-sm rounded d-none d-lg-inline-flex"} target={"_blank"} rel={"noopener"}>
            <i className={"bx bx-cart fs-5 lh-1 me-1"}></i>
             Buy now
          </a>
        </div>
      </header>


      {/* Breadcrumb */}
      <nav className={"container py-4 mb-lg-2 mt-lg-3"} aria-label={"breadcrumb"}>
        <ol className={"breadcrumb mb-0"}>
          <li className={"breadcrumb-item"}>
            <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
          </li>
          <li className={"breadcrumb-item"}>
            <a href={"portfolio-grid.html"}>Portfolio</a>
          </li>
          <li className={"breadcrumb-item active"} aria-current={"page"}>Single Project</li>
        </ol>
      </nav>


      {/* Page title */}
      <section className={"container pb-4 mb-2 mb-lg-3"}>
        <h1>Single Project 3D Rendering of Human Sculpture</h1>
        <p className={"text-muted mb-0"}>NTF / Graphic Design / Art / Identity / Motion Design </p>
      </section>


      {/* Hero image (Parallax) */}
      <section className={"jarallax"} data-jarallax={""} data-speed={"0.4"}>
        <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/portfolio/single/hero.jpg)" }}></div>
        <div className={"d-none d-xxl-block"} style={{ "height": "800px" }}></div>
        <div className={"d-none d-lg-block d-xxl-none"} style={{ "height": "600px" }}></div>
        <div className={"d-none d-md-block d-lg-none"} style={{ "height": "450px" }}></div>
        <div className={"d-md-none"} style={{ "height": "400px" }}></div>
      </section>


      {/* About project */}
      <section className={"container py-5 my-1 my-md-4 my-lg-5"}>
        <div className={"row"}>
          <div className={"col-lg-7 mb-4 mb-lg-0"}>
            <div className={"pe-lg-4 me-lg-3 pe-xl-0 me-xl-0"}>
              <h2 className={"h1 mb-4"}>About</h2>
              <p className={"fs-lg mb-0"}>Lacinia pulvinar at diam, urna, non blandit. Cras id enim tortor nascetur. Cursus ante eu nam ut non vestibulum sem. Ullamcorper quis varius eu, vel. Sagittis ut suspendisse et, nec. Parturient eu iaculis sit dolor, erat mauris. Leo at egestas aliquet duis pellentesque amet. Proin mattis ac ornare malesuada sed. Diam libero tortor suspendisse molestie non duis enim. Lectus pulvinar euismod et risus egestas. Cursus porttitor id faucibus eu vestibulum. Eu blandit faucibus nulla adipiscing amet ullamcorper.</p>
            </div>
          </div>
          <div className={"col-lg-5 col-xl-4 offset-xl-1 border-start-lg"}>
            <div className={"ps-lg-4 ms-lg-3"}>
              <h3 className={"h5 d-flex align-items-center"}>
                <i className={"bx bx-help-circle text-primary fs-4 me-2"}></i>
                Challenge
              </h3>
              <p className={"pb-4 mb-0 mb-lg-3"}>Ultricies massa iaculis vestibulum egestas vestibulum, cursus. Leo non arcu ultricies senectus a purus sed.</p>
              <h3 className={"h5 d-flex align-items-center"}>
                <i className={"bx bx-bulb text-primary fs-4 me-2"}></i>
                Solution
              </h3>
              <p className={"mb-0"}>Sit tellus id proin viverra iaculis pellentesque ornare. Diam augue sit feugiat porttitor leo, fusce vel ac. Placerat vulputate quisque.</p>
            </div>
          </div>
        </div>
      </section>


      {/* Image grid (Parallax) */}
      <section className={"container position-relative pt-1 pt-md-3"}>
        <div className={"row align-items-start"}>
          <div className={"rellax col-lg-5 col-sm-6 mb-4 mb-sm-0"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"sm"}>
            <img src={"/assets/img/portfolio/single/01.jpg"} className={"rounded-3"} width={526} alt={"Image"} />
          </div>
          <div className={"rellax col-lg-7 col-sm-6 d-sm-flex justify-content-end pt-sm-4 pt-lg-5 mt-md-3 mb-4 mb-sm-0"} data-rellax-percentage={"0.5"} data-rellax-speed={"-1.25"} data-disable-parallax-down={"sm"}>
            <div><img src={"/assets/img/portfolio/single/03.jpg"} className={"rounded-3"} width={416} alt={"Image"} /></div>
          </div>
          <div className={"rellax col-lg-5 col-sm-6 d-sm-flex justify-content-lg-end pt-sm-5 mt-lg-5 mb-4 mb-sm-0"} data-rellax-percentage={"0.5"} data-rellax-speed={"-1.25"} data-disable-parallax-down={"sm"}>
            <div><img src={"/assets/img/portfolio/single/04.jpg"} className={"rounded-3"} width={416} alt={"Image"} /></div>
          </div>
          <div className={"rellax col-lg-7 col-sm-6 d-sm-flex justify-content-center mt-sm-n5 mb-4 mb-sm-0"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.25"} data-disable-parallax-down={"sm"}>
            <div><img src={"/assets/img/portfolio/single/05.jpg"} className={"d-block rounded-3 mt-xl-n5"} width={526} alt={"Image"} /></div>
          </div>
        </div>
        <div className={"row position-sm-absolute top-50 start-0 translate-middle-sm-y w-100 d-flex mt-md-n5"}>
          <div className={"rellax col-lg-5 col-sm-6 offset-sm-3 offset-lg-4 mt-sm-n5"} data-rellax-percentage={"0.5"} data-rellax-speed={"1.4"} data-disable-parallax-down={"sm"}>
            <img src={"/assets/img/portfolio/single/02.jpg"} className={"d-block rounded-3 mt-xl-n5"} width={526} alt={"Image"} />
          </div>
        </div>
      </section>


      {/* Results */}
      <section className={"container py-5 my-2 my-md-4 my-lg-5"}>
        <div className={"row py-md-3"}>
          <div className={"col-md-3 offset-lg-1"}>
            <h2>Results</h2>
          </div>
          <div className={"col-lg-7 col-md-9"}>
            <p className={"fs-lg pb-4 mb-2 mb-lg-3"}>Vitae eget in vulputate quam. Turpis habitasse egestas vitae, sed tortor, nunc. Enim, magna duis lectus mauris magna orci, nunc. Tincidunt ultrices mauris, sed quisque. Vulputate volutpat egestas facilisi morbi proin sagittis. Ipsum eleifend commodo eu, at et adipiscing. Viverra turpis sem in tincidunt viverra aliquet eleifend. Adipiscing elit, donec volutpat ante aliquet imperdiet quis hendrerit.</p>
            <div className={"row row-cols-1 row-cols-sm-3 g-4"}>
              <div className={"col"}>
                <h3 className={"h1 mb-2"}>+1,200</h3>
                <p className={"mb-0"}><span className={"fw-semibold"}>Requests</span> per Week</p>
              </div>
              <div className={"col"}>
                <h3 className={"h1 mb-2"}>+760</h3>
                <p className={"mb-0"}><span className={"fw-semibold"}>New Clients</span> per Month</p>
              </div>
              <div className={"col"}>
                <h3 className={"h1 mb-2"}>+480</h3>
                <p className={"mb-0"}><span className={"fw-semibold"}>Remote</span> Sales Experts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      {/* Testimonial */}
      <section className={"bg-secondary py-5"}>
        <div className={"container py-2 py-md-4 py-lg-5"}>
          <div className={"row"}>
            <div className={"col-md-4"}>
              <div className={"position-relative d-flex h-100"}>
                <div className={"position-absolute top-0 start-0 w-100 h-100 rounded-3 bg-size-cover bg-repeat-0 bg-position-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/03.jpg)" }}></div>
              </div>
            </div>
            <div className={"col-md-8"}>
              <figure className={"card position-relative border-0 shadow-sm py-3 p-0 p-lg-4 mt-4 mb-0 ms-xl-5"}>
                <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4 ms-lg-5"}>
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
      </section>


      {/* Related projects (Carousel on narrow screens) */}
      <section className={"container py-5 mt-2 mt-md-4 mt-lg-5 mb-xl-2"}>
        <h2 className={"h1 text-center pt-2 pt-md-3 pb-4 mb-2 mb-lg-3"}>Explore More Projects</h2>
        <div className={"swiper"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 24,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"560\": {\n              \"slidesPerView\": 2\n            },\n            \"1000\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide h-auto"}>
              <div className={"card card-portfolio"}>
                <div className={"card-img"}>
                  <img src={"/assets/img/portfolio/single/related01.jpg"} alt={"Image"} />
                </div>
                <div className={"card-body"}>
                  <h3 className={"h4 mb-2"}>
                    <a href={"portfolio-single-project.html"} className={"stretched-link"}>3D Shape Illustration</a>
                  </h3>
                  <div className={"card-portfolio-meta"}>
                    <span className={"text-muted"}>3D Design / Illustratio / Art</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto"}>
              <div className={"card card-portfolio"}>
                <div className={"card-img"}>
                  <img src={"/assets/img/portfolio/single/related02.jpg"} alt={"Image"} />
                </div>
                <div className={"card-body"}>
                  <h3 className={"h4 mb-2"}>
                    <a href={"portfolio-single-project.html"} className={"stretched-link"}>Mobile Banking App</a>
                  </h3>
                  <div className={"card-portfolio-meta"}>
                    <span className={"text-muted"}>Mobile App Desig / UI / UX</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto"}>
              <div className={"card card-portfolio"}>
                <div className={"card-img"}>
                  <img src={"/assets/img/portfolio/single/related03.jpg"} alt={"Image"} />
                </div>
                <div className={"card-body"}>
                  <h3 className={"h4 mb-2"}>
                    <a href={"portfolio-single-project.html"} className={"stretched-link"}>Big Blue Whale Shape</a>
                  </h3>
                  <div className={"card-portfolio-meta"}>
                    <span className={"text-muted"}>3D Pollygonal Shape / Graphic Design / Art</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-sm-2 mt-4"}></div>
        </div>
      </section>


      {/* Contact CTA */}
      <section className={"container pb-lg-2 mt-md-n2"}>
        <div className={"card border-0 bg-gradient-primary"}>
          <div className={"card-body p-md-5 p-4 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/landing/digital-agency/contact-bg.png)" }}>
            <div className={"py-md-5 py-4 text-center"}>
              <h3 className={"h4 fw-normal text-light opacity-75"}>Want to work with us? Let’s talk</h3>
              <a href={"mailto:email@example.com"} className={"display-6 text-light"}>email@example.com</a>
              <div className={"pt-md-5 pt-4 pb-md-2"}>
                <a href={"contacts-v1.html"} className={"btn btn-lg btn-light"}>Contact us</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer pt-5 pb-4 pb-lg-5"}>
      <div className={"container pt-lg-4"}>
        <div className={"row pb-5"}>
          <div className={"col-lg-4 col-md-6"}>
            <div className={"navbar-brand text-dark p-0 me-0 mb-3 mb-lg-4"}>
              <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
              Silicon
            </div>
            <p className={"fs-sm pb-lg-3 mb-4"}>Proin ipsum pharetra, senectus eget scelerisque varius pretium platea velit. Lacus, eget eu vitae nullam proin turpis etiam mi sit. Non feugiat feugiat egestas nulla nec. Arcu tempus, eget elementum dolor ullamcorper sodales ultrices eros.</p>
            <form className={"needs-validation"} noValidate>
              <label htmlFor={"subscr-email"} className={"form-label"}>Subscribe to our newsletter</label>
              <div className={"input-group"}>
                <input type={"email"} id={"subscr-email"} className={"form-control rounded-start ps-5"} placeholder={"Your email"} required />
                <i className={"bx bx-envelope fs-lg text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"}></i>
                <div className={"invalid-tooltip position-absolute top-100 start-0"}>Please provide a valid email address.</div>
                <button type={"submit"} className={"btn btn-primary"}>Subscribe</button>
              </div>
            </form>
          </div>
          <div className={"col-xl-6 col-lg-7 col-md-5 offset-xl-2 offset-md-1 pt-4 pt-md-1 pt-lg-0"}>
            <div id={"footer-links"} className={"row"}>
              <div className={"col-lg-4"}>
                <h6 className={"mb-2"}>
                  <a href={"#useful-links"} className={"d-block text-dark dropdown-toggle d-lg-none py-2"} data-bs-toggle={"collapse"}>Useful Links</a>
                </h6>
                <div id={"useful-links"} className={"collapse d-lg-block"} data-bs-parent={"#footer-links"}>
                  <ul className={"nav flex-column pb-lg-1 mb-lg-3"}>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Home</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Services</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Our Works</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Blog</a></li>
                  </ul>
                  <ul className={"nav flex-column mb-2 mb-lg-0"}>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Terms & Conditions</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Privacy Policy</a></li>
                  </ul>
                </div>
              </div>
              <div className={"col-xl-4 col-lg-3"}>
                <h6 className={"mb-2"}>
                  <a href={"#social-links"} className={"d-block text-dark dropdown-toggle d-lg-none py-2"} data-bs-toggle={"collapse"}>Socials</a>
                </h6>
                <div id={"social-links"} className={"collapse d-lg-block"} data-bs-parent={"#footer-links"}>
                  <ul className={"nav flex-column mb-2 mb-lg-0"}>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Facebook</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>LinkedIn</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Twitter</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Behance</a></li>
                  </ul>
                </div>
              </div>
              <div className={"col-xl-4 col-lg-5 pt-2 pt-lg-0"}>
                <h6 className={"mb-2"}>Contact Us</h6>
                <a href={"mailto:email@example.com"} className={"fw-medium"}>email@example.com</a>
              </div>
            </div>
          </div>
        </div>
        <p className={"nav d-block fs-xs text-center text-md-start pb-2 pb-lg-0 mb-0"}>
          © All rights reserved. Made by 
          <a className={"nav-link d-inline-block p-0"} href={"https://createx.studio/"} target={"_blank"} rel={"noopener"}>Createx Studio</a>
        </p>
      </div>
    </footer>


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
