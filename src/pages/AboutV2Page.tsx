import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/about-v2.html. Original HTML was not modified. */
export default function AboutV2Page(): JSX.Element {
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


      {/* Hero image */}
      <div className={"jarallax d-none d-md-block"} data-jarallax={""} data-speed={"0.35"}>
        <span className={"position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary-translucent"}></span>
        <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/about/cover.jpg)" }}></div>
        <div className={"d-none d-xxl-block"} style={{ "height": "700px" }}></div>
        <div className={"d-none d-md-block d-xxl-none"} style={{ "height": "550px" }}></div>
      </div>


      {/* Breadcrumb */}
      <nav className={"container py-4 mb-2 my-lg-3"} aria-label={"breadcrumb"}>
        <ol className={"breadcrumb mb-0"}>
          <li className={"breadcrumb-item"}>
            <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
          </li>
          <li className={"breadcrumb-item active"} aria-current={"page"}>About v.2</li>
        </ol>
      </nav>


      {/* About company */}
      <section className={"container pb-5 mb-md-2 mb-lg-4"}>
        <h1 className={"border-bottom pb-4"}>Who We Are</h1>
        <div className={"row pt-2 pt-md-3"}>
          <div className={"col-md-6"}>
            <p className={"fs-lg pe-lg-4 mb-1 mb-lg-4"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet. Nascetur lobortis diam, duis orci. Vitae nibh amet lorem pellentesque.</p>
          </div>
          <div className={"col-md-6"}>
            <p className={"fs-lg ps-lg-4 mb-1 mb-lg-4"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar. In ac fermentum sit in orci.</p>
          </div>
        </div>
      </section>


      {/* Stats */}
      <section className={"container pb-5 mb-2 mb-md-4 mb-lg-5"}>
        <div className={"bg-secondary rounded-3 py-5 px-3 px-md-0"}>
          <div className={"row justify-content-center mb-2 py-md-2 py-lg-4"}>
            <div className={"col-lg-10 col-md-11"}>
              <h2 className={"pb-3"}>Overpass by Numbers</h2>
              <div className={"row row-cols-1 row-cols-md-2 g-4"}>

                {/* Item */}
                <div className={"col"}>
                  <div className={"card h-100 border-0 shadow-sm p-md-2 p-lg-4"}>
                    <div className={"card-body d-flex align-items-center"}>
                      <div className={"bg-primary shadow-primary rounded-3 flex-shrink-0 p-3"}>
                        <img src={"/assets/img/about/icons/headset-light.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                      </div>
                      <div className={"ps-4 ms-lg-3"}>
                        <h3 className={"display-5 mb-1"}>2,480</h3>
                        <p className={"mb-0"}><span className={"fw-semibold"}>Remote</span> Professionals</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"col"}>
                  <div className={"card h-100 border-0 shadow-sm p-md-2 p-lg-4"}>
                    <div className={"card-body d-flex align-items-center"}>
                      <div className={"bg-primary shadow-primary rounded-3 flex-shrink-0 p-3"}>
                        <img src={"/assets/img/about/icons/chat-light.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                      </div>
                      <div className={"ps-4 ms-lg-3"}>
                        <h3 className={"display-5 mb-1"}>1,200</h3>
                        <p className={"mb-0"}><span className={"fw-semibold"}>Requests</span> per Week</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"col"}>
                  <div className={"card h-100 border-0 shadow-sm p-md-2 p-lg-4"}>
                    <div className={"card-body d-flex align-items-center"}>
                      <div className={"bg-primary shadow-primary rounded-3 flex-shrink-0 p-3"}>
                        <img src={"/assets/img/about/icons/add-group-light.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                      </div>
                      <div className={"ps-4 ms-lg-3"}>
                        <h3 className={"display-5 mb-1"}>760</h3>
                        <p className={"mb-0"}><span className={"fw-semibold"}>New Clients</span> per Month</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"col"}>
                  <div className={"card h-100 border-0 shadow-sm p-md-2 p-lg-4"}>
                    <div className={"card-body d-flex align-items-center"}>
                      <div className={"bg-primary shadow-primary rounded-3 flex-shrink-0 p-3"}>
                        <img src={"/assets/img/about/icons/location-light.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                      </div>
                      <div className={"ps-4 ms-lg-3"}>
                        <h3 className={"display-5 mb-1"}>58</h3>
                        <p className={"mb-0"}><span className={"fw-semibold"}>Countries</span> Using Our Product</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Gallery */}
      <section className={"container pb-5 mb-2 mb-md-4 mb-lg-5 mt-n2"}>
        <div className={"d-flex align-items-center justify-content-between pb-4 mb-2"}>
          <h2 className={"h1 mb-0"}>We are Powerful</h2>
          <a href={"#"} className={"btn btn-outline-primary btn-lg"}>
            <i className={"bx bx-images fs-4 lh-1 me-2"}></i>
            See all photos
          </a>  
        </div>
        <div className={"gallery row g-4"} data-video={"true"} data-thumbnails={"true"}>
          <div className={"col-md-5"}>
            <a href={"https://www.youtube.com/watch?v=zPo5ZaH6sW8"} className={"gallery-item video-item is-hovered rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Silicon Inc. Showreel by Marvin McKinney</h6>"}>
              <img src={"/assets/img/about/gallery/01.jpg"} alt={"Gallery thumbnail"} />
              <div className={"gallery-item-caption p-4"}>
                <h4 className={"text-light mb-1"}>Silicon Inc.</h4>
                <p className={"mb-0"}>Showreel by Marvin McKinney</p>
              </div>
            </a>
          </div>
          <div className={"col-md-3 col-sm-5"}>
            <a href={"/assets/img/about/gallery/02.jpg"} className={"gallery-item rounded-3 mb-4"} data-sub-html={"<h6 class=\"fs-sm text-light\">Program for apprentices</h6>"}>
              <img src={"/assets/img/about/gallery/02.jpg"} alt={"Gallery thumbnail"} />
              <div className={"gallery-item-caption fs-sm fw-medium"}>Program for apprentices</div>
            </a>
            <a href={"/assets/img/about/gallery/03.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Modern bright offices</h6>"}>
              <img src={"/assets/img/about/gallery/03.jpg"} alt={"Gallery thumbnail"} />
              <div className={"gallery-item-caption fs-sm fw-medium"}>Modern bright offices</div>
            </a>
          </div>
          <div className={"col-md-4 col-sm-7"}>
            <a href={"/assets/img/about/gallery/04.jpg"} className={"gallery-item rounded-3 mb-4"} data-sub-html={"<h6 class=\"fs-sm text-light\">Friendly professional team</h6>"}>
              <img src={"/assets/img/about/gallery/04.jpg"} alt={"Gallery thumbnail"} />
              <div className={"gallery-item-caption fs-sm fw-medium"}>Friendly professional team</div>
            </a>
            <a href={"/assets/img/about/gallery/05.jpg"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Efficient project management</h6>"}>
              <img src={"/assets/img/about/gallery/05.jpg"} alt={"Gallery thumbnail"} />
              <div className={"gallery-item-caption fs-sm fw-medium"}>Efficient project management</div>
            </a>
          </div>
        </div>
      </section>


      {/* Brands (Carousel) */}
      <section className={"container pb-3 pb-lg-5 mb-3 mb-xl-4"}>
        <h2 className={"text-center pb-md-2"}>Trusted by Leading Companies</h2>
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


      {/* Testimonials (Slider) */}
      <section className={"container pb-5 mb-2 mb-md-4 mb-xl-5"}>
        <div className={"row"}>
          <div className={"col-md-5 mb-4 mb-md-0"}>
            <div className={"card justify-content-center bg-dark h-100 p-4 p-lg-5"}>
              <div className={"p-2"}>
                <h3 className={"display-4 text-primary mb-1"}>200+</h3>
                <h2 className={"text-light pb-5 mb-2"}>Clients Already Served</h2>
                <a href={"#"} className={"d-inline-flex align-items-center rounded-3 text-decoration-none py-3 px-4"} style={{ "backgroundColor": "#3e4265" }}>
                  <div className={"pe-3"}>
                    <div className={"fs-xs text-light text-uppercase opaciy-70 mb-2"}>Reviewed on</div>
                    <img src={"/assets/img/about/clutch-logo.svg"} width={97} alt={"Clutch"} />
                  </div>
                  <div className={"ps-1"}>
                    <div className={"text-nowrap mb-2"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                    </div>
                    <div className={"text-light opacity-70"}>49 reviews</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className={"col-md-7"}>
            <div className={"card border-0 shadow-sm p-4 p-xxl-5"}>

              {/* Slider prev/next buttons + Quotation mark */}
              <div className={"d-flex justify-content-between pb-4 mb-2"}>
                <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none"}>
                  <i className={"bx bxs-quote-left"}></i>
                </span>
                <div className={"d-flex"}>
                  <button type={"button"} id={"prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} id={"next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>
              </div>   
              
              {/* Slider */}
              <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                \"spaceBetween\": 24,\n                \"loop\": true,\n                \"pagination\": {\n                  \"el\": \".swiper-pagination\",\n                  \"clickable\": true\n                },\n                \"navigation\": {\n                  \"prevEl\": \"#prev\",\n                  \"nextEl\": \"#next\"\n                }\n              }"}>
                <div className={"swiper-wrapper"}>
        
                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-1"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/05.jpg"} width={48} className={"rounded-circle"} alt={"Ralph Edwards"} />
                        <div className={"ps-3"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                          <span className={"fs-sm text-muted"}>Head of Marketing at Lorem Company</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>
        
                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-2"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                        <div className={"ps-3"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                          <span className={"fs-sm text-muted"}>Strategic Advisor at Ipsum Ltd.</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>
        
                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-3"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/01.jpg"} width={48} className={"rounded-circle"} alt={"Darrell Steward"} />
                        <div className={"ps-3"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                          <span className={"fs-sm text-muted"}>Project Manager at Company Ltd.</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>
                </div>
        
                {/* Pagination (bullets) */}
                <div className={"swiper-pagination position-relative pt-3 mt-4"}></div>
              </div>        
            </div>
          </div>
        </div>
      </section>


      {/* Team (Slider) */}
      <section className={"container-fluid pt-lg-2 pb-5 mb-2 mb-md-4 mb-lg-5"}>
        <h2 className={"h1 text-center pb-md-1 mb-1 mb-sm-3"}>Our Leaders</h2>
        <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"loop\": true,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"480\": {\n              \"slidesPerView\": 2\n            },\n            \"700\": {\n              \"slidesPerView\": 3\n            },\n            \"900\": {\n              \"slidesPerView\": 4\n            },\n            \"1160\": {\n              \"slidesPerView\": 5\n            },\n            \"1500\": {\n              \"slidesPerView\": 6\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <div className={"card card-body card-hover bg-light border-0 text-center mx-2"}>
                <img src={"/assets/img/team/09.jpg"} className={"d-block rounded-circle mx-auto mb-3"} width={162} alt={"Ralph Edwards"} />
                <h5 className={"fw-medium fs-lg mb-1"}>Ralph Edwards</h5>
                <p className={"fs-sm mb-3"}>Co-Founder</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-facebook btn-sm me-2"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-linkedin btn-sm me-2"} aria-label={"LinkedIn"}>
                    <i className={"bx bxl-linkedin"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-twitter btn-sm"} aria-label={"Twitter"}>
                    <i className={"bx bxl-twitter"}></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <div className={"card card-body card-hover bg-light border-0 text-center mx-2"}>
                <img src={"/assets/img/team/10.jpg"} className={"d-block rounded-circle mx-auto mb-3"} width={162} alt={"Darrell Steward"} />
                <h5 className={"fw-medium fs-lg mb-1"}>Darrell Steward</h5>
                <p className={"fs-sm mb-3"}>Lead Developer</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-facebook btn-sm me-2"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-stack-overflow btn-sm me-2"} aria-label={"Stack Overflow"}>
                    <i className={"bx bxl-stack-overflow"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-github btn-sm"} aria-label={"GitHub"}>
                    <i className={"bx bxl-github"}></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <div className={"card card-body card-hover bg-light border-0 text-center mx-2"}>
                <img src={"/assets/img/team/11.jpg"} className={"d-block rounded-circle mx-auto mb-3"} width={162} alt={"Cameron Williamson"} />
                <h5 className={"fw-medium fs-lg mb-1"}>Cameron Williamson</h5>
                <p className={"fs-sm mb-3"}>Creative Director</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-facebook btn-sm me-2"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-dribbble btn-sm me-2"} aria-label={"Dribbble"}>
                    <i className={"bx bxl-dribbble"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-linkedin btn-sm"} aria-label={"LinkedIn"}>
                    <i className={"bx bxl-linkedin"}></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <div className={"card card-body card-hover bg-light border-0 text-center mx-2"}>
                <img src={"/assets/img/team/12.jpg"} className={"d-block rounded-circle mx-auto mb-3"} width={162} alt={"Jerome Bell"} />
                <h5 className={"fw-medium fs-lg mb-1"}>Jerome Bell</h5>
                <p className={"fs-sm mb-3"}>Marketing Director</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-instagram btn-sm me-2"} aria-label={"Instagram"}>
                    <i className={"bx bxl-instagram"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-linkedin btn-sm"} aria-label={"LinkedIn"}>
                    <i className={"bx bxl-linkedin"}></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <div className={"card card-body card-hover bg-light border-0 text-center mx-2"}>
                <img src={"/assets/img/team/13.jpg"} className={"d-block rounded-circle mx-auto mb-3"} width={162} alt={"Annette Black"} />
                <h5 className={"fw-medium fs-lg mb-1"}>Annette Black</h5>
                <p className={"fs-sm mb-3"}>Lead UI Designer</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-facebook btn-sm me-2"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-dribbble btn-sm me-2"} aria-label={"Dribbble"}>
                    <i className={"bx bxl-dribbble"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-behance btn-sm"} aria-label={"Behance"}>
                    <i className={"bx bxl-behance"}></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <div className={"card card-body card-hover bg-light border-0 text-center mx-2"}>
                <img src={"/assets/img/team/14.jpg"} className={"d-block rounded-circle mx-auto mb-3"} width={162} alt={"Marvin McKinney"} />
                <h5 className={"fw-medium fs-lg mb-1"}>Marvin McKinney</h5>
                <p className={"fs-sm mb-3"}>Senior Project Manager</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-facebook btn-sm me-2"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-linkedin btn-sm me-2"} aria-label={"LinkedIn"}>
                    <i className={"bx bxl-linkedin"}></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <div className={"card card-body card-hover bg-light border-0 text-center mx-2"}>
                <img src={"/assets/img/team/15.jpg"} className={"d-block rounded-circle mx-auto mb-3"} width={162} alt={"Esther Howard"} />
                <h5 className={"fw-medium fs-lg mb-1"}>Esther Howard</h5>
                <p className={"fs-sm mb-3"}>Motion Designer</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-facebook btn-sm me-2"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-dribbble btn-sm me-2"} aria-label={"Dribbble"}>
                    <i className={"bx bxl-dribbble"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-behance btn-sm"} aria-label={"Behance"}>
                    <i className={"bx bxl-behance"}></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-3 mt-3"}></div>
        </div>
      </section>


      {/* Contact form */}
      <section className={"container pb-5 mb-2 mb-md-4 mb-lg-5"}>
        <div className={"position-relative bg-secondary rounded-3 py-5 mb-2"}>
          <div className={"row pb-2 py-md-3 py-lg-5 px-4 px-lg-0 position-relative zindex-3"}>
            <div className={"col-xl-3 col-lg-4 col-md-5 offset-lg-1"}>
              <p className={"lead mb-2 mb-md-3"}>Ready to get started?</p>
              <h2 className={"h1 pb-3"}>Don’t Hesitate to Contact Us</h2>
            </div>
            <form className={"col-lg-6 col-md-7 offset-xl-1 needs-validation"} noValidate>
              <div className={"row"}>
                <div className={"col-sm-6 mb-4"}>
                  <label htmlFor={"name"} className={"form-label fs-base"}>Full name</label>
                  <input type={"text"} id={"name"} className={"form-control form-control-lg"} required />
                  <div className={"invalid-feedback"}>Please enter your name!</div>
                </div>
                <div className={"col-sm-6 mb-4"}>
                  <label htmlFor={"email"} className={"form-label fs-base"}>Email</label>
                  <input type={"email"} id={"email"} className={"form-control form-control-lg"} required />
                  <div className={"invalid-feedback"}>Please provide a valid email address!</div>
                </div>
                <div className={"col-12 pb-2 mb-4"}>
                  <label htmlFor={"message"} className={"form-label fs-base"}>Message</label>
                  <textarea id={"message"} className={"form-control form-control-lg"} rows={4} required></textarea>
                  <div className={"invalid-feedback"}>Please enter your message!</div>
                </div>
              </div>
              <button type={"submit"} className={"btn btn-primary shadow-primary btn-lg"}>Send request</button>
            </form>
          </div>

          {/* Pattern */}
          <div className={"position-absolute end-0 bottom-0 text-primary"}>
            <svg width={416} height={444} viewBox={"0 0 416 444"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}><path opacity={"0.08"} fillRule={"evenodd"} clipRule={"evenodd"} d={"M240.875 615.746C389.471 695.311 562.783 640.474 631.69 504.818C700.597 369.163 645.201 191.864 496.604 112.299C348.007 32.7335 174.696 87.5709 105.789 223.227C36.8815 358.882 92.278 536.18 240.875 615.746ZM208.043 680.381C388.035 776.757 605.894 713.247 694.644 538.527C783.394 363.807 709.428 144.04 529.436 47.6636C349.443 -48.7125 131.584 14.7978 42.8343 189.518C-45.916 364.238 28.0504 584.005 208.043 680.381Z"} fill={"currentColor"}></path><path opacity={"0.08"} fillRule={"evenodd"} clipRule={"evenodd"} d={"M262.68 572.818C382.909 637.194 526.686 594.13 584.805 479.713C642.924 365.295 595.028 219.601 474.799 155.224C354.57 90.8479 210.793 133.912 152.674 248.33C94.5545 362.747 142.45 508.442 262.68 572.818ZM253.924 590.054C382.526 658.913 538.182 613.536 601.593 488.702C665.004 363.867 612.156 206.847 483.554 137.988C354.953 69.129 199.296 114.506 135.886 239.341C72.4752 364.175 125.323 521.195 253.924 590.054Z"} fill={"currentColor"}></path></svg>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark border-top border-light pt-5 pb-4 pb-lg-5"} data-bs-theme={"dark"}>
      <div className={"container pt-xl-4"}>
        <div className={"row pb-5"}>
          <div className={"col-lg-4 col-md-6"}>
            <div className={"navbar-brand text-dark p-0 me-0 mb-3 mb-lg-4"}>
              <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
              Silicon
            </div>
            <p className={"fs-sm text-light opacity-70 pb-lg-3 mb-4"}>Proin ipsum pharetra, senectus eget scelerisque varius pretium platea velit. Lacus, eget eu vitae nullam proin turpis etiam mi sit. Non feugiat feugiat egestas nulla nec. Arcu tempus, eget elementum dolor ullamcorper sodales ultrices eros.</p>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Case Studies</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About Us</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>News & Insights</a></li>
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
          <span className={"text-light opacity-50"}>© All rights reserved. Made by </span>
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
