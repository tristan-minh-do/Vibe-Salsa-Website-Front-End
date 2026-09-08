import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/services-single-v2.html. Original HTML was not modified. */
export default function ServicesSingleV2Page(): JSX.Element {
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
          <a href={"index.html"} className={"navbar-brand pe-3"}>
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

      
      {/* Hero */}
      <section className={"container pt-4 pb-5 mb-lg-5"}>

        {/* Breadcrumb mobile */}
        <nav className={"d-md-none pb-3 mb-2 mb-lg-3"} aria-label={"breadcrumb"}>
          <ol className={"breadcrumb mb-0"}>
            <li className={"breadcrumb-item"}>
              <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
            </li>
            <li className={"breadcrumb-item"}>
              <a href={"#"}>Services</a>
            </li>
            <li className={"breadcrumb-item active"} aria-current={"page"}>Dental Care</li>
          </ol>
        </nav>

        <div className={"row row-cols-1 row-cols-md-2 g-0 pb-2"}>

          {/* Image */}
          <div className={"col order-md-2 position-relative bg-position-center bg-size-cover bg-repeat-0 zindex-2"} style={{ "backgroundImage": "url(/assets/img/services/single/dental.jpg)", "borderRadius": ".5rem .5rem .5rem 0" }}>
            <div style={{ "height": "250px" }}></div>
          </div>

          {/* Text + Breadcrumb desktop */}
          <div className={"col order-md-1"}>
            <nav className={"d-none d-md-block py-3 mb-2 mb-lg-3"} aria-label={"breadcrumb"}>
              <ol className={"breadcrumb mb-0"}>
                <li className={"breadcrumb-item"}>
                  <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
                </li>
                <li className={"breadcrumb-item"}>
                  <a href={"#"}>Services</a>
                </li>
                <li className={"breadcrumb-item active"} aria-current={"page"}>Dental Care</li>
              </ol>
            </nav>

            <div className={"bg-secondary rounded-3 p-4 p-lg-5 mt-n2 mt-md-0 me-md-n2"}>
              <div className={"px-sm-3 px-xl-4 pt-4 py-md-3 py-lg-4 py-xl-5"}>
                <h1 className={"pb-2 pb-xxl-3"}>Dental Care</h1>
                <p className={"pb-2 mb-4 mb-xxl-5"}>Vestibulum nunc lectus auctor quis natoque lectus tortor lacus, eu nunc feugiat nisl maecenas nulla hac morbi. Sollicitudin cursus in habitasse adipiscing  sed aenean sapien maecenas lectus auctor. Non feugiat feugiat egestas nulla nec. Arcu tempus, eget elementum dolor ullamcorper sodales ultrices eros.</p>
                <div className={"d-xxl-flex align-items-center"}>
                  <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Make an appointment</a>
                  <ul className={"list-unstyled ps-xxl-4 pt-4 pt-xxl-0 ms-xxl-2"}>
                    <li><strong>Mon — Fri:</strong> 9:00 am — 22:00 am</li>
                    <li><strong>Sat — Sun:</strong> 9:00 am — 20:00 am</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Dental services */}
      <section className={"container pb-5 mb-3 mb-md-4 mb-lg-5"}>
        <h2 className={"h1 text-center"}>Diagnosis of dental diseases</h2>
        <p className={"text-center pb-1 pb-sm-0 mb-4 mb-sm-5"}>Nisi augue at ridiculus  ullamcorper ibendum  nunc dignissim </p>
        <div className={"row align-items-lg-center"}>
          <div className={"col-sm-6 col-lg-3"}>
            <div className={"pe-lg-4 pe-xl-5"}>
              <div className={"text-center text-lg-end pb-2 mb-4 mb-xl-5"}>
                <img src={"/assets/img/services/single/icons/01.svg"} className={"d-inline-block"} width={56} alt={"Icon"} />
                <h3 className={"h5 pt-1 my-2"}>Dental cleaning</h3>
                <p className={"fs-sm mb-0"}>Mi ac neque gravida sit tellus elit tellus nunc ultricies semper velit sagittis</p>
              </div>
              <div className={"text-center text-lg-end pb-2 mb-4 mb-xl-5"}>
                <img src={"/assets/img/services/single/icons/02.svg"} className={"d-inline-block"} width={56} alt={"Icon"} />
                <h3 className={"h5 pt-1 my-2"}>Surgery and implant</h3>
                <p className={"fs-sm mb-0"}>Diam sed sit praesent in porttitor mi posuere sem in sit arcu massa</p>
              </div>
              <div className={"text-center text-lg-end"}>
                <img src={"/assets/img/services/single/icons/03.svg"} className={"d-inline-block"} width={56} alt={"Icon"} />
                <h3 className={"h5 pt-1 my-2"}>Thooth removal</h3>
                <p className={"fs-sm mb-0"}>Mi habitasse in mollis orci elementum duis ultricies vehicula nullam tristique</p>
              </div>
            </div>
          </div>
          <div className={"col-lg-6 d-none d-lg-block"}>
            <div className={"ratio ratio-1x1 border rounded-circle position-relative mx-auto"} style={{ "maxWidth": "580px" }}>
              <div className={"p-5"}>
                <img src={"/assets/img/services/single/tooth.jpg"} className={"rounded-circle"} alt={"Tooth"} />
              </div>
            </div>
          </div>
          <div className={"col-sm-6 col-lg-3"}>
            <div className={"ps-lg-4 ps-xl-5"}>
              <div className={"text-center text-lg-start pb-2 mb-4 mb-xl-5"}>
                <img src={"/assets/img/services/single/icons/04.svg"} className={"d-inline-block"} width={56} alt={"Icon"} />
                <h3 className={"h5 pt-1 my-2"}>Thooth implant</h3>
                <p className={"fs-sm mb-0"}>Bibendum massa nam enim erat suspendisse sagittis risus urna</p>
              </div>
              <div className={"text-center text-lg-start pb-2 mb-4 mb-xl-5"}>
                <img src={"/assets/img/services/single/icons/05.svg"} className={"d-inline-block"} width={56} alt={"Icon"} />
                <h3 className={"h5 pt-1 my-2"}>Full teeth cleaning</h3>
                <p className={"fs-sm mb-0"}>Nisiner elit leo aliquam vulputate venenatis pellentesque pulvinar</p>
              </div>
              <div className={"text-center text-lg-start"}>
                <img src={"/assets/img/services/single/icons/06.svg"} className={"d-inline-block"} width={56} alt={"Icon"} />
                <h3 className={"h5 pt-1 my-2"}>Aesthetic dentistry</h3>
                <p className={"fs-sm mb-0"}>Pellentesque rhoncus viverra vestibulum, purus purus</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Team (carousel) */}
      <section className={"container pt-md-1 pb-3"}>
        <h2 className={"h1 text-center pb-3 pb-lg-4"}>Our Dental Specialists</h2>
        <div className={"swiper"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 24,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": { \"slidesPerView\": 2 },\n            \"700\": { \"slidesPerView\": 3 },\n            \"991\": { \"slidesPerView\": 4 }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/team/17.jpg"} className={"rounded-3"} alt={"Dr. Esther Howard"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                        <i className={"bx bxl-linkedin"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                        <i className={"bx bxl-twitter"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Esther Howard</h3>
                  <p className={"fs-sm mb-2"}>Dentist</p>
                  <div className={"d-flex align-items-center justify-content-center"}>
                    <div className={"text-nowrap me-1"}>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                    </div>
                    <span className={"fs-xs text-muted"}>(4 reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/team/18.jpg"} className={"rounded-3"} alt={"Dr. Jerome Bell"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                        <i className={"bx bxl-linkedin"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                        <i className={"bx bxl-twitter"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Jerome Bell</h3>
                  <p className={"fs-sm mb-2"}>Dentist</p>
                  <div className={"d-flex align-items-center justify-content-center"}>
                    <div className={"text-nowrap me-1"}>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bx-star text-muted fs-sm opacity-75"}></i>
                    </div>
                    <span className={"fs-xs text-muted"}>(12 reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/team/19.jpg"} className={"rounded-3"} alt={"Dr. Ralph Edwards"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                        <i className={"bx bxl-linkedin"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                        <i className={"bx bxl-twitter"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Ralph Edwards</h3>
                  <p className={"fs-sm mb-2"}>Surgeon</p>
                  <div className={"d-flex align-items-center justify-content-center"}>
                    <div className={"text-nowrap me-1"}>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                    </div>
                    <span className={"fs-xs text-muted"}>(8 reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/team/21.jpg"} className={"rounded-3"} alt={"Dr. Annette Black"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                        <i className={"bx bxl-linkedin"}></i>
                      </a>
                      <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                        <i className={"bx bxl-twitter"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Annette Black</h3>
                  <p className={"fs-sm mb-2"}>Dentist</p>
                  <div className={"d-flex align-items-center justify-content-center"}>
                    <div className={"text-nowrap me-1"}>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bxs-star text-warning fs-sm"}></i>
                      <i className={"bx bx-star text-muted fs-sm opacity-75"}></i>
                    </div>
                    <span className={"fs-xs text-muted"}>(10 reviews)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-4 mt-1"}></div>
        </div>
      </section>


      {/* Prices */}
      <section className={"container pt-4 pb-2 py-md-4 py-lg-5"}>
        <div className={"row pb-1"}>
          <div className={"col-md-5 col-xl-4 text-center text-md-start pb-4 mb-2"}>
            <h2 className={"h1 mb-lg-4"}>Our prices for best results</h2>
            <p className={"pb-4 mb-1 mb-lg-3"}>Nisi augue at ridiculus  ullamcorper ibendum  nunc dignissim habitasse in mollis orci. Elementum duis ultricies vehicula nullam tristique.</p>
            <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Make an appointment</a>
          </div>
          <div className={"col-md-7 offset-xl-1"}>
            <div className={"bg-secondary rounded-3 p-4"}>
              <div className={"d-flex justify-content-between align-items-center border-bottom pb-4 mx-sm-3 mb-4"}>
                <span className={"fs-xl fw-500"}>Surgery and Implantation</span>
                <span>from<span className={"h5 ms-2 mb-0"}>$120</span></span>
              </div>
              <div className={"d-flex justify-content-between align-items-center border-bottom pb-4 mx-sm-3 mb-4"}>
                <span className={"fs-xl"}>Full teeth cleaning</span>
                <span>from<span className={"h5 ms-2 mb-0"}>$1,200</span></span>
              </div>
              <div className={"d-flex justify-content-between align-items-center border-bottom pb-4 mx-sm-3 mb-4"}>
                <span className={"fs-xl"}>Therapeutic dentistry</span>
                <span>from<span className={"h5 ms-2 mb-0"}>$500</span></span>
              </div>
              <div className={"d-flex justify-content-between align-items-center border-bottom pb-4 mx-sm-3 mb-4"}>
                <span className={"fs-xl"}>Aesthetic dentistry</span>
                <span>from<span className={"h5 ms-2 mb-0"}>$2,000</span></span>
              </div>
              <div className={"d-flex justify-content-between align-items-center border-bottom pb-4 mx-sm-3 mb-4"}>
                <span className={"fs-xl"}>Professional oral hygiene</span>
                <span>from<span className={"h5 ms-2 mb-0"}>$100</span></span>
              </div>
              <div className={"d-flex justify-content-between align-items-center mx-3"}>
                <span className={"fs-xl"}>Full teeth cleaning</span>
                <span>from<span className={"h5 ms-2 mb-0"}>$1,300</span></span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Latest news */}
      <section className={"container py-5 mb-1 mb-md-4 mb-lg-5"}>
        <h2 className={"h1 text-center pt-1 pb-4 mb-1 mb-lg-3"}>Latest News & Healthy Tips</h2>
        <div className={"position-relative px-xl-5"}>
          
          {/* Slider prev/next buttons */}
          <button type={"button"} id={"prev-news"} className={"btn btn-prev btn-icon btn-sm position-absolute top-50 start-0 translate-middle-y d-none d-xl-inline-flex"} aria-label={"Previous"}>
            <i className={"bx bx-chevron-left"}></i>
          </button>
          <button type={"button"} id={"next-news"} className={"btn btn-next btn-icon btn-sm position-absolute top-50 end-0 translate-middle-y d-none d-xl-inline-flex"} aria-label={"Next"}>
            <i className={"bx bx-chevron-right"}></i>
          </button>

          {/* Slider */}
          <div className={"px-xl-2"}>
            <div className={"swiper mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"loop\": true,\n              \"pagination\": {\n                \"el\": \".swiper-pagination\",\n                \"clickable\": true\n              },\n              \"navigation\": {\n                \"prevEl\": \"#prev-news\",\n                \"nextEl\": \"#next-news\"\n              },\n              \"breakpoints\": {\n                \"500\": { \"slidesPerView\": 2 },\n                \"1000\": { \"slidesPerView\": 3 }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/landing/medical/news/01.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Diseases</a>
                        <span className={"fs-sm text-muted"}>12 hours ago</span>
                      </div>
                      <h3 className={"h5 mb-0"}>
                        <a href={"#"}>Updates on COVID-19 vaccination efforts in your area</a>
                      </h3>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/36.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Ralph Edwards</h6>
                          <span className={"fs-sm text-muted"}>MBBS, MD Gynaecology</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/landing/medical/news/02.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Healthy Tips</a>
                        <span className={"fs-sm text-muted"}>1 day ago</span>
                      </div>
                      <h3 className={"h5 mb-0"}>
                        <a href={"#"}>New drug to halt dementia after multiple head injuries</a>
                      </h3>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/37.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Jenny Wilson</h6>
                          <span className={"fs-sm text-muted"}>Ph.D. Physiology</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/landing/medical/news/03.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Psychology</a>
                        <span className={"fs-sm text-muted"}>Nov 24, 2023</span>
                      </div>
                      <h3 className={"h5 mb-0"}>
                        <a href={"#"}>Empowering women to make their health a priority</a>
                      </h3>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/38.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Albert Flores</h6>
                          <span className={"fs-sm text-muted"}>M.Sc. Clinical Neuroscience</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/landing/medical/news/04.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Health</a>
                        <span className={"fs-sm text-muted"}>Oct 13, 2023</span>
                      </div>
                      <h3 className={"h5 mb-0"}>
                        <a href={"#"}>Vitamin D: benefits, deficiency, sources, and dosage</a>
                      </h3>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/37.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Jenny Wilson</h6>
                          <span className={"fs-sm text-muted"}>Ph.D. Physiology</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
              </div>
    
              {/* Pagination (bullets) */}
              <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
            </div>
          </div>
        </div>
      </section>


      {/* Contacts */}
      <section className={"container pb-5 mb-1 mb-md-4 mb-lg-5"}>
        <div className={"row pb-xl-3"}>
          <div className={"col-md-6 pb-2 pb-md-0 mb-4 mb-md-0"}>
            <div className={"gallery rounded-3 shadow-sm"}>
              <a href={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17239.8060668495!2d-122.43668227971098!3d37.741526659411576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f7e1259a3ed73%3A0xaae7371cd8db1e38!2sNoe%20Valley%20Bakery!5e0!3m2!1sen!2sua!4v1637757959377!5m2!1sen!2sua"} data-iframe={"true"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Noe Valley Bakery 24th Street, San Francisco, CA, USA</h6>"}>
                <i className={"bx bxs-map text-primary display-5 position-absolute top-50 start-50 translate-middle mb-0"}></i>
                <img src={"/assets/img/landing/medical/map.jpg"} alt={"Map cover"} />
                <div className={"gallery-item-caption fs-sm fw-medium"}>Expand the map</div>
              </a>
            </div>
          </div>
          <div className={"col-xl-5 col-md-6 offset-xl-1"}>
            <h2 className={"h1 pb-4 mb-1 mb-lg-3"}>Get Free Professional Consultation</h2>
            <ul className={"list-unstyled pb-3 mb-0 mb-lg-3"}>
              <li className={"d-flex mb-3"}>
                <i className={"bx bx-map text-muted fs-xl mt-1 me-2"}></i>
                Noe Valley Bakery 24th Street, San Francisco, CA, USA
              </li>
              <li className={"d-flex mb-3"}>
                <i className={"bx bx-phone-call text-muted fs-xl mt-1 me-2"}></i>
                (406) 555-0120
              </li>
              <li className={"d-flex mb-3"}>
                <i className={"bx bx-time text-muted fs-xl mt-1 me-2"}></i>
                <div>
                  <div><span className={"text-dark fw-semibold me-1"}>Mon – Fri:</span>9:00 am – 22:00 pm</div>
                  <div><span className={"text-dark fw-semibold me-1"}>Sat – Sun:</span>9:00 am – 20:00 pm</div>
                </div>
              </li>
              <li className={"d-flex mb-3"}>
                <i className={"bx bx-envelope text-muted fs-xl mt-1 me-2"}></i>
                example@email.com
              </li>
            </ul>
            <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Make an appointment</a>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-secondary pt-5 pb-4 pb-lg-5"}>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Services</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Prices</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>News</a></li>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Instagram</a></li>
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
