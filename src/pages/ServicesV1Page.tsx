import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/services-v1.html. Original HTML was not modified. */
export default function ServicesV1Page(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


    {/* Page loading spinner */}
    


    {/* Page wrapper for sticky footer */}
    {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
    <main className={"page-wrapper position-relative zindex-2"}>


      {/* Navbar */}
      {/* Remove "navbar-sticky" class to make navigation bar scrollable with the page */}
      <header className={"header navbar navbar-expand-lg position-absolute navbar-sticky"}>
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

      <div className={"bg-secondary pt-5"} style={{ "paddingBottom": "228px" }}>
  
        {/* Breadcrumb */}
        <nav className={"container pt-5 pb-4 mb-lg-2"} aria-label={"breadcrumb"}>
          <ol className={"breadcrumb pt-lg-3 mb-0"}>
            <li className={"breadcrumb-item"}>
              <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
            </li>
            <li className={"breadcrumb-item active"} aria-current={"page"}>Services v.1</li>
          </ol>
        </nav>
  
  
        {/* Page title + Services grid */}
        <section className={"container pb-2 pb-md-4 pb-lg-5 mb-3"}>
          <h1 className={"pb-4"}>Services v.1</h1>
          <div className={"row row-cols-1 row-cols-md-2"}>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 me-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/cms.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Custom Software Development
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Nisi, dis sed cursus eget pellentesque mattis. Odio eu proin aliquam a. Semper bibendum tellus non tellus, facilisi dignissim in quam massa. Aliquam, feugiat ut cum tellus, sit. Quis consectetur gravida ac ac lectus cursus egestas.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/rocket.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Software Integration
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Id eget blandit sapien cras massa lectus lorem placerat. Quam dolor commodo fermentum bibendum dictumst. Risus pretium eget at viverra eget. Sit neque adipiscing malesuada blandit justo, quam.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/mobile-app.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Mobile App Development
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Nunc, justo, diam orci, dictum purus convallis risus. Suscipit hendrerit at egestas id id blandit interdum est. Integer fames placerat turpis pretium quis hac leo lacus. Orci, dictum nunc mus quis semper eu bibendum enim, morbi.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/analytics.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Business Analytics
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Gravida eget euismod tempus diam dignissim quam. Dignissim magnis blandit faucibus convallis augue nisl, etiam. Feugiat ut molestie non arcu senectus sed. Diam pellentesque sit mattis nec amet varius nunc a sed.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/web-search.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Software Testing
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Quis rhoncus quam venenatis facilisi. Risus dis libero nisl condimentum quis. Tincidunt ultricies vulputate ornare nunc rhoncus in. Ultrices dolor eu natoque volutpat praesent curabitur ultricies.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/timer.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Project Management
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Massa dis morbi sagittis, tellus sit gravida. Id ut non ut in faucibus eu, ac. Tempus feugiat enim id pellentesque a sagittis vitae, convallis. Nunc, arcu enim orci ullamcorper aenean. Scelerisque eget a nibh bibendum commodo.</p>
                </div>
              </a>
            </div>
          </div>
        </section>
      </div>


      {/* Testimonials */}
      <section className={"container pb-5 mb-2 mb-lg-4"} style={{ "marginTop": "-228px" }}>
        <h2 className={"h1 pb-3 pb-lg-4"}>What Our Clients Say</h2>
        <div className={"row"}>
          <div className={"col-md-4 d-none d-md-block"}>

            {/* Swiper tabs (Author images) */}
            <div className={"swiper-tabs"}>

              {/* Author 1 image */}
              <div id={"author-1"} className={"card bg-transparent border-0 swiper-tab active"}>
                <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/01.jpg)" }}></div>
              </div>

              {/* Author 2 image */}
              <div id={"author-2"} className={"card bg-transparent border-0 swiper-tab"}>
                <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/02.jpg)" }}></div>
              </div>

              {/* Author 3 image */}
              <div id={"author-3"} className={"card bg-transparent border-0 swiper-tab"}>
                <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/03.jpg)" }}></div>
              </div>
            </div>
          </div>
          <div className={"col-md-8"}>
            <div className={"position-relative ms-xxl-5"}>
              <div className={"d-none d-dark-mode-block bg-dark position-absolute top-0 start-0 w-100 h-100 rounded-3"}></div>
              <div className={"card border-light shadow-sm zindex-2 mt-4 pt-5 p-4 p-xxl-5"}>
                <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none position-absolute top-0 translate-middle-y"}>
                  <i className={"bx bxs-quote-left"}></i>
                </span>
  
                
                {/* Slider */}
                <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                  \"spaceBetween\": 24,\n                  \"loop\": true,\n                  \"tabs\": true,\n                  \"navigation\": {\n                    \"prevEl\": \"#prev\",\n                    \"nextEl\": \"#next\"\n                  }\n                }"}>
                  <div className={"swiper-wrapper"}>
  
                    {/* Item */}
                    <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-1"}>
                      <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                        <blockquote className={"card-body p-0 mb-0"}>
                          <p className={"fs-lg mb-0"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar. In ac fermentum sit in orci.</p>
                        </blockquote>
                        <figcaption className={"card-footer border-0 d-sm-flex w-100 pb-2"}>
                          <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                            <img src={"/assets/img/avatar/01.jpg"} width={48} className={"d-md-none rounded-circle"} alt={"Darrell Steward"} />
                            <div className={"ps-3 ps-md-0"}>
                              <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                              <span className={"fs-sm text-muted"}>Project Manager</span>
                            </div>
                          </div>
                          <img src={"/assets/img/brands/04.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                        </figcaption>
                      </figure>
                    </div>
  
                    {/* Item */}
                    <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-2"}>
                      <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                        <blockquote className={"card-body p-0 mb-0"}>
                          <p className={"fs-lg mb-0"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet. Nascetur lobortis diam, duis orci.</p>
                        </blockquote>
                        <figcaption className={"card-footer border-0 d-sm-flex w-100 pb-2"}>
                          <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                            <img src={"/assets/img/avatar/06.jpg"} width={48} className={"d-md-none rounded-circle"} alt={"Annette Black"} />
                            <div className={"ps-3 ps-md-0"}>
                              <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                              <span className={"fs-sm text-muted"}>Strategic Advisor</span>
                            </div>
                          </div>
                          <img src={"/assets/img/brands/02.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                        </figcaption>
                      </figure>
                    </div>
  
                    {/* Item */}
                    <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-3"}>
                      <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                        <blockquote className={"card-body p-0 mb-0"}>
                          <p className={"fs-lg mb-0"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa.</p>
                        </blockquote>
                        <figcaption className={"card-footer border-0 d-sm-flex w-100 pb-2"}>
                          <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                            <img src={"/assets/img/avatar/05.jpg"} width={48} className={"d-md-none rounded-circle"} alt={"Ralph Edwards"} />
                            <div className={"ps-3 ps-md-0"}>
                              <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                              <span className={"fs-sm text-muted"}>Head of Marketing</span>
                            </div>
                          </div>
                          <img src={"/assets/img/brands/01.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                </div>        
              </div>
            </div>
          </div>
        </div>

        {/* Slider Prev / Next buttons */}
        <div className={"d-flex justify-content-center justify-content-md-start pt-3 mt-2 mt-md-3"}>
          <button type={"button"} id={"prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
            <i className={"bx bx-chevron-left"}></i>
          </button>
          <button type={"button"} id={"next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
            <i className={"bx bx-chevron-right"}></i>
          </button>
        </div>
      </section>


      {/* Features */}
      <section className={"container pb-5 mb-2 mb-md-4 mb-lg-5"}>
        <h2 className={"h1 text-center pt-1 pt-xl-2 mb-4"}>Why Choose Us?</h2>
        <p className={"fs-lg text-muted text-center pb-4 mb-2 mb-lg-3"}>We personalize how we work to fit your project needs. Our approach helps augment innovation.</p>
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 pb-xl-3"}>
          <div className={"col text-center border-end"}>
            <div className={"card d-table border-0 rounded-circle shadow-sm p-3 mx-auto mb-4"}>
              <img src={"/assets/img/landing/software-agency-1/features/01.svg"} width={32} alt={"Icon"} />
            </div>
            <h3 className={"h5 mb-2 mb-lg-0"}>Build a functional prototype in 24 hrs</h3>
          </div>
          <div className={"col text-center border-end"}>
            <div className={"card d-table border-0 rounded-circle shadow-sm p-3 mx-auto mb-4"}>
              <img src={"/assets/img/landing/software-agency-1/features/02.svg"} width={32} alt={"Icon"} />
            </div>
            <h3 className={"h5 mb-2 mb-lg-0"}>Create an MVP within two weeks</h3>
          </div>
          <div className={"col text-center border-end"}>
            <div className={"card d-table border-0 rounded-circle shadow-sm p-3 mx-auto mb-4"}>
              <img src={"/assets/img/landing/software-agency-1/features/03.svg"} width={32} alt={"Icon"} />
            </div>
            <h3 className={"h5 mb-2 mb-lg-0"}>Kickstart software development</h3>
          </div>
          <div className={"col text-center"}>
            <div className={"card d-table border-0 rounded-circle shadow-sm p-3 mx-auto mb-4"}>
              <img src={"/assets/img/landing/software-agency-1/features/04.svg"} width={32} alt={"Icon"} />
            </div>
            <h3 className={"h5 mb-2 mb-lg-0"}>Get 24/7 tech & business support</h3>
          </div>
        </div>
      </section>


      {/* Contact form */}
      <section className={"container"}>
        <div className={"bg-secondary rounded-3 py-5 px-3 px-sm-4 px-lg-0"}>
          <div className={"row align-items-center pt-1 pb-2 py-lg-4"}>
            <div className={"col-xl-4 col-lg-5 col-md-6 offset-lg-1 mb-4 pb-3 mb-md-0 pb-md-0"}>
              <h2 className={"h1 mb-lg-4"}>Get in Touch</h2>
              <p className={"pb-2 pb-md-4 pb-lg-5"}>Have a project in mind? To request a quote contact us directly or fill out the form and let us know how we can help.</p>
              <h3 className={"mb-lg-4"}>Contact Info</h3>
              <ul className={"list-unstyled pb-3 pb-md-4 pb-lg-5 mb-2"}>
                <li className={"mb-2"}>
                  <a href={"tel:4065550120"} className={"nav-link d-flex align-items-center p-0"}>
                    <i className={"bx bx-phone-call fs-xl text-primary me-2"}></i>
                    (406) 555‑0120
                  </a>
                </li>
                <li className={"mb-2"}>
                  <a href={"mailto:example@email.com"} className={"nav-link d-flex align-items-center p-0"}>
                    <i className={"bx bx-envelope fs-xl text-primary me-2"}></i>
                    example@email.com
                  </a>
                </li>
                <li className={"mb-2"}>
                  <a href={"#"} className={"nav-link d-flex align-items-center p-0"}>
                    <i className={"bx bx-map fs-xl text-primary me-2"}></i>
                    2464 Royal Ln. Mesa,New Jersey 45463
                  </a>
                </li>
              </ul>
              <div className={"d-flex"}>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-facebook me-3"} aria-label={"Facebook"}>
                  <i className={"bx bxl-facebook"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-twitter me-3"} aria-label={"Twitter"}>
                  <i className={"bx bxl-twitter"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-linkedin me-3"} aria-label={"LinkedIn"}>
                  <i className={"bx bxl-linkedin"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-instagram"} aria-label={"Instagram"}>
                  <i className={"bx bxl-instagram"}></i>
                </a>
              </div>
            </div>
            <div className={"col-lg-5 col-md-6 offset-xl-1"}>
              <div className={"card border-0 shadow-sm p-sm-2"}>
                <form className={"card-body needs-validation"} noValidate>
                  <div className={"mb-4"}>
                    <label htmlFor={"service"} className={"form-label fs-base"}>Service</label>
                    <select id={"service"} className={"form-select form-select-lg"} required>
                      <option value={""} defaultChecked disabled>Choose the service you are interested in</option>
                      <option value={"Custom Software Development"}>Custom Software Development</option>
                      <option value={"Software Integration"}>Software Integration</option>
                      <option value={"Mobile App Development"}>Mobile App Development</option>
                      <option value={"Business Analytics"}>Business Analytics</option>
                      <option value={"Software Testing"}>Software Testing</option>
                      <option value={"Project Management"}>Project Management</option>
                    </select>
                    <div className={"invalid-feedback"}>Please choose the service!</div>
                  </div>
                  <div className={"mb-4"}>
                    <label htmlFor={"name"} className={"form-label fs-base"}>Full name</label>
                    <input type={"text"} id={"name"} className={"form-control form-control-lg"} required />
                    <div className={"invalid-feedback"}>Please enter your name!</div>
                  </div>
                  <div className={"mb-4"}>
                    <label htmlFor={"email"} className={"form-label fs-base"}>Email address</label>
                    <input type={"email"} id={"email"} className={"form-control form-control-lg"} required />
                    <div className={"invalid-feedback"}>Please provide a valid email address!</div>
                  </div>
                  <div className={"mb-4 pb-2"}>
                    <label htmlFor={"message"} className={"form-label fs-base"}>Email address</label>
                    <textarea id={"message"} className={"form-control form-control-lg"} rows={3} placeholder={"Tell us about your project"} required></textarea>
                    <div className={"invalid-feedback"}>Please enter you message!</div>
                  </div>
                  <button type={"submit"} className={"btn btn-primary shadow-primary btn-lg"}>Send request</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark pt-5 pb-4 pb-lg-5"} style={{ "marginTop": "-150px" }} data-bs-theme={"dark"}>
      <div style={{ "height": "158px" }}></div>
      <div className={"container pt-lg-4"}>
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
