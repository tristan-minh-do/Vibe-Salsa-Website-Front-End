import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-online-courses.html. Original HTML was not modified. */
export default function LandingOnlineCoursesPage(): JSX.Element {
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
                  <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"} aria-current={"page"}>Landings</a>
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
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Pages</a>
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


      {/* Hero section with layer parallax gfx */}
      <section className={"position-relative py-5"}>

        {/* Gradient BG */}
        <div className={"position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-10"}></div>

        {/* Content */}
        <div className={"container position-relative zindex-2 py-lg-4"}>
          <div className={"row"}>
            <div className={"col-lg-5 d-flex flex-column pt-lg-4 pt-xl-5"}>
              <h5 className={"my-2"}>Welcome!</h5>
              <h1 className={"display-3 mb-4"}>Learn <span className={"text-primary"}>IT Online</span> with No Limits</h1>
              <p className={"fs-lg mb-5"}>Enjoy our great selection of IT courses. Choose from more than 25K online video courses and become an IT expert now!</p>

              {/* Desktop form */}
              <form className={"d-none d-sm-flex mb-5"}>
                <div className={"input-group d-block d-sm-flex input-group-lg me-3"}>
                  <input type={"text"} className={"form-control w-50"} placeholder={"Search courses..."} />
                  <select className={"form-select w-50"}>
                    <option value={""} defaultChecked disabled>Categories</option>
                    <option value={"Web Development"}>Web Development</option>
                    <option value={"Mobile Development"}>Mobile Development</option>
                    <option value={"Programming"}>Programming</option>
                    <option value={"Game Development"}>Game Development</option>
                    <option value={"Software Testing"}>Software Testing</option>
                    <option value={"Software Engineering"}>Software Engineering</option>
                    <option value={"Network & Security"}>Network & Security</option>
                  </select>
                </div>
                <button type={"submit"} className={"btn btn-icon btn-primary btn-lg"} aria-label={"Search"}>
                  <i className={"bx bx-search"}></i>
                </button>
              </form>
              
              {/* Mobile form */}
              <form className={"d-sm-none mb-5"}>
                <input type={"text"} className={"form-control form-control-lg mb-2"} placeholder={"Search courses..."} />
                <select className={"form-select form-select-lg mb-2"}>
                  <option value={""} defaultChecked disabled>Categories</option>
                  <option value={"Web Development"}>Web Development</option>
                  <option value={"Mobile Development"}>Mobile Development</option>
                  <option value={"Programming"}>Programming</option>
                  <option value={"Game Development"}>Game Development</option>
                  <option value={"Software Testing"}>Software Testing</option>
                  <option value={"Software Engineering"}>Software Engineering</option>
                  <option value={"Network & Security"}>Network & Security</option>
                </select>
                <button type={"submit"} className={"btn btn-icon btn-primary btn-lg w-100 d-sm-none"} aria-label={"Search"}>
                  <i className={"bx bx-search"}></i>
                </button>
              </form>
              <div className={"d-flex align-items-center mt-auto mb-3 mb-lg-0 pb-4 pb-lg-0 pb-xl-5"}>
                <div className={"d-flex me-3"}>
                  <div className={"d-flex align-items-center justify-content-center bg-light rounded-circle"} style={{ "width": "52px", "height": "52px" }}>
                    <img src={"/assets/img/avatar/08.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  </div>
                  <div className={"d-flex align-items-center justify-content-center bg-light rounded-circle ms-n3"} style={{ "width": "52px", "height": "52px" }}>
                    <img src={"/assets/img/avatar/15.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  </div>
                  <div className={"d-flex align-items-center justify-content-center bg-light rounded-circle ms-n3"} style={{ "width": "52px", "height": "52px" }}>
                    <img src={"/assets/img/avatar/16.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  </div>
                </div>
                <span className={"fs-sm"}><span className={"text-primary fw-semibold"}>10K+</span> students are already with us</span>
              </div>
            </div>
            <div className={"col-lg-7"}>

              {/* Parallax gfx */}
              <div className={"parallax mx-auto me-lg-0"} style={{ "maxWidth": "648px" }}>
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
      </section>


      {/* Popular courses */}
      <section className={"container mt-2 mt-sm-3 py-md-3 py-lg-5"}>
        <div className={"row py-5"}>
          <div className={"col-lg-3 col-md-4"}>

            {/* Nav tabs */}
            <ul className={"nav nav-tabs flex-nowrap overflow-auto flex-md-column pb-2 pb-md-0 mb-3 mb-md-5"} role={"tablist"}>
              <li className={"nav-item"}>
                <a href={"#"} className={"nav-link d-inline-block text-nowrap active"} role={"tab"} aria-selected={"true"}>Web Development</a>
              </li>
              <li className={"nav-item"}>
                <a href={"#"} className={"nav-link d-inline-block text-nowrap"} role={"tab"} aria-selected={"false"}>Data Science</a>
              </li>
              <li className={"nav-item"}>
                <a href={"#"} className={"nav-link d-inline-block text-nowrap"} role={"tab"} aria-selected={"false"}>Mobile Development</a>
              </li>
              <li className={"nav-item"}>
                <a href={"#"} className={"nav-link d-inline-block text-nowrap"} role={"tab"} aria-selected={"false"}>Programming</a>
              </li>
              <li className={"nav-item"}>
                <a href={"#"} className={"nav-link d-inline-block text-nowrap"} role={"tab"} aria-selected={"false"}>Game Development</a>
              </li>
              <li className={"nav-item"}>
                <a href={"#"} className={"nav-link d-inline-block text-nowrap"} role={"tab"} aria-selected={"false"}>Software Testing</a>
              </li>
              <li className={"nav-item"}>
                <a href={"#"} className={"nav-link d-inline-block text-nowrap"} role={"tab"} aria-selected={"false"}>Software Engineering</a>
              </li>
              <li className={"nav-item"}>
                <a href={"#"} className={"nav-link d-inline-block text-nowrap"} role={"tab"} aria-selected={"false"}>Network & Security</a>
              </li>
            </ul>
            <a href={"portfolio-courses.html"} className={"btn btn-outline-primary btn-lg d-none d-md-inline-flex"}>
              See all courses
              <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
            </a>
          </div>
          <div className={"col-lg-9 col-md-8"}>

            {/* Title + prev/next buttons */}
            <div className={"d-flex align-items-center justify-content-between pb-4 mb-3"}>
              <h2 className={"h1 mb-0 me-3"}>Popular Courses</h2>
              <div className={"d-flex"}>
                <button type={"button"} id={"popular-prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                  <i className={"bx bx-chevron-left"}></i>
                </button>
                <button type={"button"} id={"popular-next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                  <i className={"bx bx-chevron-right"}></i>
                </button>
              </div>
            </div>

            {/* Courses slider */}
            <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"spaceBetween\": 8,\n              \"pagination\": {\n                \"el\": \".swiper-pagination\",\n                \"clickable\": true\n              },\n              \"navigation\": {\n                \"prevEl\": \"#popular-prev\",\n                \"nextEl\": \"#popular-next\"\n              },\n              \"breakpoints\": {\n                \"560\": {\n                  \"slidesPerView\": 2\n                },\n                \"768\": {\n                  \"slidesPerView\": 1\n                },\n                \"850\": {\n                  \"slidesPerView\": 2\n                },\n                \"1200\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>

                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                      <span className={"badge bg-success position-absolute top-0 start-0 zindex-2 mt-3 ms-3"}>Best Seller</span>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/portfolio/courses/01.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-3"}>
                      <h3 className={"h5 mb-2"}>
                        <a href={"portfolio-single-course.html"}>Fullstack Web Developer Course from Scratch</a>
                      </h3>
                      <p className={"fs-sm mb-2"}>By Albert Flores</p>
                      <p className={"fs-lg fw-semibold text-primary mb-0"}>$12.50</p>
                    </div>
                    <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                      <div className={"d-flex align-items-center me-4"}>
                        <i className={"bx bx-time fs-xl me-1"}></i>
                        220 hours
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-like fs-xl me-1"}></i>
                        94% (4.2K)
                      </div>
                    </div>
                  </article>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/portfolio/courses/02.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-3"}>
                      <h3 className={"h5 mb-2"}>
                        <a href={"portfolio-single-course.html"}>HTML, CSS, JavaScript Web Developer</a>
                      </h3>
                      <p className={"fs-sm mb-2"}>By Jenny Wilson & Marvin McKinney</p>
                      <p className={"fs-lg fw-semibold text-primary mb-0"}>$15.99</p>
                    </div>
                    <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                      <div className={"d-flex align-items-center me-4"}>
                        <i className={"bx bx-time fs-xl me-1"}></i>
                        160 hours
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-like fs-xl me-1"}></i>
                        92% (3.1K)
                      </div>
                    </div>
                  </article>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                      <span className={"badge bg-danger position-absolute top-0 start-0 zindex-2 mt-3 ms-3"}>Sale!</span>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/portfolio/courses/03.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-3"}>
                      <h3 className={"h5 mb-2"}>
                        <a href={"portfolio-single-course.html"}>HTML, CSS, JavaScript Web Developer</a>
                      </h3>
                      <p className={"fs-sm mb-2"}>By Robert Fox</p>
                      <p className={"text-muted mb-0"}><span className={"fs-lg fw-semibold text-danger me-2"}>$9.99</span><del>$44.99</del></p>
                    </div>
                    <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                      <div className={"d-flex align-items-center me-4"}>
                        <i className={"bx bx-time fs-xl me-1"}></i>
                        210 hours
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-like fs-xl me-1"}></i>
                        98% (2.7K)
                      </div>
                    </div>
                  </article>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/portfolio/courses/05.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-3"}>
                      <h3 className={"h5 mb-2"}>
                        <a href={"portfolio-single-course.html"}>Data Science & Machine Learning with Python</a>
                      </h3>
                      <p className={"fs-sm mb-2"}>By Esther Howard</p>
                      <p className={"fs-lg fw-semibold text-primary mb-0"}>$13.99</p>
                    </div>
                    <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                      <div className={"d-flex align-items-center me-4"}>
                        <i className={"bx bx-time fs-xl me-1"}></i>
                        170 hours
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-like fs-xl me-1"}></i>
                        96% (3.8K)
                      </div>
                    </div>
                  </article>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/portfolio/courses/08.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-3"}>
                      <h3 className={"h5 mb-2"}>
                        <a href={"portfolio-single-course.html"}>The Ultimate Guide to Unity Game Development</a>
                      </h3>
                      <p className={"fs-sm mb-2"}>By Albert Flores</p>
                      <p className={"fs-lg fw-semibold text-primary mb-0"}>$29.99</p>
                    </div>
                    <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                      <div className={"d-flex align-items-center me-4"}>
                        <i className={"bx bx-time fs-xl me-1"}></i>
                        250 hours
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-like fs-xl me-1"}></i>
                        95% (5.4K)
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              {/* Pagination (bullets) */}
              <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
            </div>
            <a href={"portfolio-courses.html"} className={"btn btn-outline-primary btn-lg w-100 d-md-none mt-3"}>
              See all courses
              <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
            </a>
          </div>
        </div>
      </section>


      {/* How it works (Steps) */}
      <section className={"container pt-4 pt-lg-0 pb-4 pb-lg-5"}>
        <h2 className={"h1 text-center pb-3 pb-md-0 mb-md-5"}>How Does It Work?</h2>
        <div className={"steps"}>
          <div className={"step pt-0 pt-md-3 pb-5"}>
            <div className={"step-number"}>
              <div className={"step-number-inner"}>1</div>
            </div>
            <div className={"step-body d-flex align-items-center ps-xl-5"}>
              <div className={"rellax d-none d-lg-block flex-shrink-0 mx-4 mx-xl-5"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.3"} data-disable-parallax-down={"lg"}>
                <img src={"/assets/img/landing/online-courses/steps/01-dark.svg"} className={"d-dark-mode-none"} width={306} alt={"Illustration"} />
                <img src={"/assets/img/landing/online-courses/steps/01-light.svg"} className={"d-none d-dark-mode-block"} width={306} alt={"Illustration"} />
              </div>
              <div className={"rellax ps-md-4 ps-xl-5"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.4"} data-disable-parallax-down={"lg"}>
                <h3 className={"h4"}>Find what fascinates you & choose your course</h3>
                <p className={"mb-0"}>Nulla faucibus mauris pellentesque blandit faucibus non. Sit ut et at suspendisse gravida hendrerit scelerisque tempus placerat.</p>
              </div>
            </div>
          </div>
          <div className={"step pt-0 pt-md-4 pb-5"}>
            <div className={"step-number"}>
              <div className={"step-number-inner"}>2</div>
            </div>
            <div className={"step-body d-flex align-items-center ps-xl-5"}>
              <div className={"rellax d-none d-lg-block flex-shrink-0 mx-4 mx-xl-5"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"lg"}>
                <img src={"/assets/img/landing/online-courses/steps/02-dark.svg"} className={"d-dark-mode-none"} width={306} alt={"Illustration"} />
                <img src={"/assets/img/landing/online-courses/steps/02-light.svg"} className={"d-none d-dark-mode-block"} width={306} alt={"Illustration"} />
              </div>
              <div className={"rellax ps-md-4 ps-xl-5"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.5"} data-disable-parallax-down={"lg"}>
                <h3 className={"h4"}>Learn by doing</h3>
                <p className={"mb-0"}>Tristique sed pharetra feugiat tempor sagittis. Ultricies eu bibendum adipiscing lacinia. Quisque praesent aliquam tempus phasellus ut integer ac nunc dapibus.</p>
              </div>
            </div>
          </div>
          <div className={"step pt-0 pt-md-4 pb-5"}>
            <div className={"step-number"}>
              <div className={"step-number-inner"}>3</div>
            </div>
            <div className={"step-body d-flex align-items-center ps-xl-5"}>
              <div className={"rellax d-none d-lg-block flex-shrink-0 mx-4 mx-xl-5"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.3"} data-disable-parallax-down={"lg"}>
                <img src={"/assets/img/landing/online-courses/steps/03-dark.svg"} className={"d-dark-mode-none"} width={306} alt={"Illustration"} />
                <img src={"/assets/img/landing/online-courses/steps/03-light.svg"} className={"d-none d-dark-mode-block"} width={306} alt={"Illustration"} />
              </div>
              <div className={"rellax ps-md-4 ps-xl-5"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.4"} data-disable-parallax-down={"lg"}>
                <h3 className={"h4"}>Get instant expert feedback</h3>
                <p className={"mb-0"}>Duis euismod enim, facilisis risus tellus pharetra lectus diam neque. Nec ultrices mi faucibus est. Magna ullamcorper potenti elementum ultricies auctor nec volutpat augue.</p>
              </div>
            </div>
          </div>
          <div className={"step pt-0 pt-md-4 pb-5"}>
            <div className={"step-number"}>
              <div className={"step-number-inner"}>4</div>
            </div>
            <div className={"step-body d-flex align-items-center ps-xl-5"}>
              <div className={"rellax d-none d-lg-block flex-shrink-0 mx-4 mx-xl-5"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"lg"}>
                <img src={"/assets/img/landing/online-courses/steps/04-dark.svg"} className={"d-dark-mode-none"} width={306} alt={"Illustration"} />
                <img src={"/assets/img/landing/online-courses/steps/04-light.svg"} className={"d-none d-dark-mode-block"} width={306} alt={"Illustration"} />
              </div>
              <div className={"rellax ps-md-4 ps-xl-5"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.6"} data-disable-parallax-down={"lg"}>
                <h3 className={"h4"}>Put your learning into practice & find your dream job</h3>
                <p className={"mb-0"}>Sed fermentum ut nibh duis. Dolor pretium arcu, tincidunt ultrices tristique arcu cursus massa gravida tortor nulla, mollis id pretium.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* What you get (Icon boxes) */}
      <section className={"container pt-1 pt-xl-3 pb-5"}>
        <h2 className={"h1 text-center pb-3 pb-md-0 mb-md-5"}>What You Get</h2>
        <div className={"swiper swiper-nav-onhover mt-n3 mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"600\": {\n              \"slidesPerView\": 2\n            },\n            \"1000\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <div className={"card card-hover h-100 mx-2"}>
                <div className={"card-body"}>
                  <div className={"d-table position-relative p-3 mb-4"}>
                    <img src={"/assets/img/landing/online-courses/icons/01.svg"} className={"position-relative zindex-2"} width={32} alt={"Icon"} />
                    <span className={"bg-primary position-absolute top-0 start-0 w-100 h-100 rounded-circle opacity-8"}></span>
                  </div>
                  <h3 className={"h5 pb-1 mb-2"}>25K+ Online Video Courses</h3>
                  <p className={"mb-0"}>Leo condimentum dignissim venenatis sit dignissim vel. Adipiscing tristique dictum vitae elementum neque.</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <div className={"card card-hover h-100 mx-2"}>
                <div className={"card-body"}>
                  <div className={"d-table position-relative p-3 mb-4"}>
                    <img src={"/assets/img/landing/online-courses/icons/02.svg"} className={"position-relative zindex-2"} width={32} alt={"Icon"} />
                    <span className={"bg-primary position-absolute top-0 start-0 w-100 h-100 rounded-circle opacity-8"}></span>
                  </div>
                  <h3 className={"h5 pb-1 mb-2"}>Mentor-Based Learning</h3>
                  <p className={"mb-0"}>Ac dapibus lacus, malesuada ridiculus donec condimentum nunc vestibulum. Mi feugiat tellus faucibus fermentum mattis ultrices.</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <div className={"card card-hover h-100 mx-2"}>
                <div className={"card-body"}>
                  <div className={"d-table position-relative p-3 mb-4"}>
                    <img src={"/assets/img/landing/online-courses/icons/03.svg"} className={"position-relative zindex-2"} width={32} alt={"Icon"} />
                    <span className={"bg-primary position-absolute top-0 start-0 w-100 h-100 rounded-circle opacity-8"}></span>
                  </div>
                  <h3 className={"h5 pb-1 mb-2"}>Lifetime Access</h3>
                  <p className={"mb-0"}>Donec interdum risus convallis tristique quis elit. Sapien turpis enim, viverra cursus facilisis dignissim condimentum.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
        </div>
      </section>


      {/* Testimonials */}
      <section className={"container pt-md-2 pb-5"}>
        <div className={"row"}>
          <div className={"col-md-5"}>
            <div className={"card h-100 border-0 overflow-hidden px-md-4"}>
              <span className={"bg-gradient-primary position-absolute top-0 start-0 w-100 h-100 opacity-10 d-none d-md-block"}></span>
              <div className={"card-body d-flex flex-column align-items-center justify-content-center position-relative zindex-2 p-0 pb-2 p-lg-4"}>
                <h2 className={"h1 text-center text-md-start p-lg-4"}>What Our Students Say About Online Courses</h2>
              </div>
            </div>
          </div>
          <div className={"col-md-7"}>
            <div className={"card border-0 shadow-sm p-4 p-xxl-5"}>
              <div className={"d-flex justify-content-between pb-4 mb-2"}>
                <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none"}>
                  <i className={"bx bxs-quote-left"}></i>
                </span>
                <div className={"d-flex"}>
                  <button type={"button"} id={"testimonials-prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} id={"testimonials-next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>
              </div>
              
              {/* Slider */}
              <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                \"spaceBetween\": 24,\n                \"loop\": true,\n                \"pagination\": {\n                  \"el\": \".swiper-pagination\",\n                  \"clickable\": true\n                },\n                \"navigation\": {\n                  \"prevEl\": \"#testimonials-prev\",\n                  \"nextEl\": \"#testimonials-next\"\n                }\n              }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Vestibulum nunc lectus auctor quis. Natoque lectus tortor lacus, eu. Nunc feugiat nisl maecenas nulla hac morbi. Vitae, donec facilisis sed nunc netus. Venenatis posuere faucibus enim est. Vel dignissim morbi blandit morbi tellus. Arcu ullamcorper quis enim.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/13.jpg"} width={60} className={"rounded-circle"} alt={"Ralph Edwards"} />
                        <div className={"ps-3"}>
                          <h6 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h6>
                          <span className={"fs-sm text-muted"}>Head of Marketing at Lorem Ltd. </span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/14.jpg"} width={60} className={"rounded-circle"} alt={"Annette Black"} />
                        <div className={"ps-3"}>
                          <h6 className={"fw-semibold lh-base mb-0"}>Annette Black</h6>
                          <span className={"fs-sm text-muted"}>Strategic Advisor at Company LLC</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/11.jpg"} width={60} className={"rounded-circle"} alt={"Darrell Steward"} />
                        <div className={"ps-3"}>
                          <h6 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h6>
                          <span className={"fs-sm text-muted"}>Project Manager at Ipsum Ltd.</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>
                </div>

                {/* Pagination (bullets) */}
                <div className={"swiper-pagination position-relative mt-5"}></div>
              </div>        
            </div>
          </div>
        </div>
      </section>


      {/* Brands (Carousel) */}
      <section className={"container mt-2 mb-lg-2 mb-xl-4 pt-3 pt-lg-5 pb-5"}>
        <h2 className={"text-center pb-md-2"}>Trusted by Leading Universities & Companies</h2>
        <div className={"swiper mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 2,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 3,\n              \"spaceBetween\": 8\n            },\n            \"650\": {\n              \"slidesPerView\": 4,\n              \"spaceBetween\": 8\n            },\n            \"900\": {\n              \"slidesPerView\": 5,\n              \"spaceBetween\": 8\n            },\n            \"1100\": {\n              \"slidesPerView\": 6,\n              \"spaceBetween\": 8\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/01.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/02.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/03.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/04.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/05.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/06.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-2 mt-4"}></div>
        </div>
      </section>


      {/* FAQ (Accordion) */}
      <section className={"container pt-1 pt-lg-3"}>
        <div className={"position-relative bg-primary rounded-3 overflow-hidden px-3 px-sm-4 px-md-0 py-5"}>

          {/* Parallax patterns */}
          <div className={"rellax position-absolute top-0 start-0 w-100 h-100 d-none d-lg-block"} data-rellax-percentage={"0.5"} data-rellax-speed={"1.75"}>
            <img src={"/assets/img/landing/online-courses/pattern-1.svg"} className={"position-absolute top-0 start-100 translate-middle ms-n4"} alt={"Pattern"} />
            <img src={"/assets/img/landing/online-courses/pattern-2.svg"} className={"position-absolute top-50 start-0 mt-n5 ms-n5"} alt={"Pattern"} />
            <img src={"/assets/img/landing/online-courses/pattern-3.svg"} className={"position-absolute top-100 start-100 translate-middle ms-n5 mt-n5"} alt={"Pattern"} />
          </div>

          <div className={"row justify-content-center position-relative zindex-2 py-lg-4"}>
            <div className={"col-xl-8 col-lg-9 col-md-10 py-2"}>
              <h2 className={"h1 text-light text-center mt-n2 mt-lg-0 mb-4 mb-lg-5"}>Frequently Asked Questions</h2>
              <div className={"accordion"} id={"faq"}>

                {/* Item */}
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h3 className={"accordion-header"}>
                    <button className={"accordion-button shadow-none rounded-3"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-1"} aria-expanded={"true"} aria-controls={"q-1"}>What if I don't have any professional background?</button>
                  </h3>
                  <div className={"accordion-collapse collapse show"} id={"q-1"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                      <p>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h3 className={"accordion-header"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-2"} aria-expanded={"false"} aria-controls={"q-2"}>How is this different from other courses on the market?</button>
                  </h3>
                  <div className={"accordion-collapse collapse"} id={"q-2"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce in facilisis nibh. Vestibulum ac porttitor sapien. Curabitur laoreet malesuada gravida. Phasellus vehicula vestibulum consequat. Curabitur feugiat eget sem vitae laoreet. Fusce porttitor finibus tellus, quis condimentum nibh. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vivamus vehicula malesuada magna at viverra. Fusce non est eget libero convallis fringilla suspendisse.</p>
                      <p>Nunc dolor velit, interdum finibus bibendum vel, mattis a magna. Mauris mollis sapien ac mi aliquet varius. Proin nec est nibh. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h3 className={"accordion-header"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-3"} aria-expanded={"false"} aria-controls={"q-3"}>How much time does it take to do my homework per week? What if I don't like it?</button>
                  </h3>
                  <div className={"accordion-collapse collapse"} id={"q-3"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Suspendisse viverra volutpat eros. Curabitur in scelerisque lacus, quis fringilla sem. Nunc rutrum vel magna et ullamcorper. Sed consectetur augue vitae ligula consectetur, eu dapibus justo molestie. Phasellus sit amet metus magna. Sed tincidunt tempus felis vitae commodo. Etiam lobortis justo in elit pretium, sit amet aliquet tellus euismod. Curabitur in purus sed turpis aliquet pretium. Nunc ut magna tempus, iaculis sem id, vulputate ipsum. Etiam fermentum malesuada quam, in tempus purus pulvinar at. Vestibulum auctor congue pharetra. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla facilisi. Nunc dolor velit, interdum finibus bibendum vel, mattis a magna. Mauris mollis sapien ac mi aliquet varius. Proin nec est nibh. In hac habitasse platea dictumst. Nullam porta risus vitae lectus pellentesque interdum. Proin ac leo fermentum, volutpat odio ut, lacinia erat. Suspendisse potenti. Praesent vitae faucibus lectus. Sed tincidunt at ex id maximus. Morbi tristique ullamcorper velit, non cursus libero eleifend quis. Aliquam aliquam odio dui.</p>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h3 className={"accordion-header"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-4"} aria-expanded={"false"} aria-controls={"q-4"}>Is there any kind of certificate of completion?</button>
                  </h3>
                  <div className={"accordion-collapse collapse"} id={"q-4"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                      <p>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h3 className={"accordion-header"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-5"} aria-expanded={"false"} aria-controls={"q-5"}>YouTube is full of free tutorials, videos and courses. Why should I take any courses here?</button>
                  </h3>
                  <div className={"accordion-collapse collapse"} id={"q-5"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce in facilisis nibh. Vestibulum ac porttitor sapien. Curabitur laoreet malesuada gravida. Phasellus vehicula vestibulum consequat. Curabitur feugiat eget sem vitae laoreet. Fusce porttitor finibus tellus, quis condimentum nibh. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vivamus vehicula malesuada magna at viverra. Fusce non est eget libero convallis fringilla suspendisse.</p>
                      <p>Nunc dolor velit, interdum finibus bibendum vel, mattis a magna. Mauris mollis sapien ac mi aliquet varius. Proin nec est nibh. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"accordion-item border-0 rounded-3 shadow-sm"}>
                  <h3 className={"accordion-header"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-6"} aria-expanded={"false"} aria-controls={"q-6"}>What happens if I forget or lose my password?</button>
                  </h3>
                  <div className={"accordion-collapse collapse"} id={"q-6"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Suspendisse viverra volutpat eros. Curabitur in scelerisque lacus, quis fringilla sem. Nunc rutrum vel magna et ullamcorper. Sed consectetur augue vitae ligula consectetur, eu dapibus justo molestie. Phasellus sit amet metus magna. Sed tincidunt tempus felis vitae commodo. Etiam lobortis justo in elit pretium, sit amet aliquet tellus euismod. Curabitur in purus sed turpis aliquet pretium. Nunc ut magna tempus, iaculis sem id, vulputate ipsum. Etiam fermentum malesuada quam, in tempus purus pulvinar at. Vestibulum auctor congue pharetra. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla facilisi. Nunc dolor velit, interdum finibus bibendum vel, mattis a magna. Mauris mollis sapien ac mi aliquet varius. Proin nec est nibh. In hac habitasse platea dictumst. Nullam porta risus vitae lectus pellentesque interdum. Proin ac leo fermentum, volutpat odio ut, lacinia erat. Suspendisse potenti. Praesent vitae faucibus lectus. Sed tincidunt at ex id maximus. Morbi tristique ullamcorper velit, non cursus libero eleifend quis. Aliquam aliquam odio dui.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Sign up form */}
      <section className={"bg-secondary pb-lg-5"} style={{ "marginTop": "-240px", "paddingTop": "300px" }}>
        <div className={"container pt-2 pt-md-3 pt-lg-5 pb-5"}>
          <h2 className={"h1 text-center pb-2 mb-4 mb-lg-5"}>Ready to Kick-Start Your Career?<br />Start Learning Today</h2>
          <div className={"row pb-3"}>
            <div className={"col-xl-7 col-md-6"}>
              <div className={"d-flex flex-column w-100 h-100 rounded-3 bg-position-center bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/landing/online-courses/signup-img.jpg)" }}></div>
            </div>
            <div className={"col-xl-5 col-md-6"}>
              <div className={"card border-0 p-lg-4"}>
                <div className={"card-body"}>
                  <h3 className={"pb-3 pb-lg-4"}>Sign up and get <span className={"text-danger"}>20% off</span> for your first course!</h3>
                  <form className={"needs-validation mb-4 pb-2 pb-lg-0 mb-lg-5"} noValidate>
                    <div className={"position-relative mb-4"}>
                      <label htmlFor={"email"} className={"form-label fs-base"}>Email address</label>
                      <input type={"email"} id={"email"} className={"form-control form-control-lg"} required />
                      <div className={"invalid-tooltip position-absolute top-100 start-0"}>Please provide a valid email address.</div>
                    </div>
                    <div className={"mb-4 pt-1 pb-2"}>
                      <label htmlFor={"password"} className={"form-label fs-base"}>Password</label>
                      <div className={"password-toggle"}>
                        <input type={"password"} id={"password"} className={"form-control form-control-lg"} required />
                        <label className={"password-toggle-btn"} aria-label={"Show/hide password"}>
                          <input className={"password-toggle-check"} type={"checkbox"} />
                          <span className={"password-toggle-indicator"}></span>
                        </label>
                        <div className={"invalid-tooltip position-absolute top-100 start-0"}>Please provide a valid email address.</div>
                      </div>
                    </div>
                    <button type={"submit"} className={"btn btn-primary btn-lg shadow-primary"}>Create free account</button>
                  </form>
                  <h6 className={"mb-4"}>Or sign up using:</h6>
                  <div className={"d-flex"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-google me-2"} aria-label={"Google"}>
                      <i className={"bx bxl-google"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook ms-1 me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin ms-1 me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-github ms-1"} aria-label={"GitHub"}>
                      <i className={"bx bxl-github"}></i>
                    </a>
                  </div>
                </div>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Courses</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Careers</a></li>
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
