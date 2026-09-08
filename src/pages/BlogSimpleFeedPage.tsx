import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/blog-simple-feed.html. Original HTML was not modified. */
export default function BlogSimpleFeedPage(): JSX.Element {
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
      {/* Remove "fixed-top" class to make navigation bar scrollable with the page */}
      <header className={"header navbar navbar-expand-lg bg-light shadow-sm shadow-dark-mode-none fixed-top"}>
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
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"} aria-current={"page"}>Account</a>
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
      <nav className={"container mt-lg-4 pt-5"} aria-label={"breadcrumb"}>
        <ol className={"breadcrumb mb-0 pt-5"}>
          <li className={"breadcrumb-item"}>
            <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
          </li>
          <li className={"breadcrumb-item active"} aria-current={"page"}>Blog Simple Feed</li>
        </ol>
      </nav>


      {/* Page content */}
      <section className={"container mt-4 pt-lg-2 pb-4"}>

        {/* Page title + Search form */}
        <div className={"row gy-4 align-items-end mb-2 pb-md-3"}>
          <div className={"col-lg-8 col-md-6"}>
            <h1 className={"mb-0"}>Blog Simple Feed</h1>
          </div>
          <div className={"col-lg-4 col-md-6"}>
            <form className={"input-group"}>
              <input type={"text"} placeholder={"Search the blog..."} className={"form-control form-control-lg rounded-3"} />
              <button type={"submit"} className={"btn btn-icon btn-lg btn-primary rounded-3 ms-3"} aria-label={"Search"}>
                <i className={"bx bx-search"}></i>
              </button>
            </form>
          </div>
        </div>

        {/* Blog posts slider */}
        <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"560\": {\n              \"slidesPerView\": 2\n            },\n            \"992\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                <div className={"card-body pb-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Tech</a>
                    <span className={"fs-sm text-muted"}>1 day ago</span>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"blog-single.html"} className={"stretched-link"}>How the Millennial Lifestyle Changes as Service Prices Rise</a>
                  </h3>
                  <p className={"mb-0"}>Sit facilisis dolor arcu, fermentum vestibulum arcu elementum imperdiet. Mauris duis eleifend faucibus amet sagittis.</p>
                </div>
                <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>2</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>0</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>3</span>
                  </div>
                </div>
              </article>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                <div className={"card-body pb-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Strategy</a>
                    <span className={"fs-sm text-muted"}>12 hours ago</span>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"blog-single.html"} className={"stretched-link"}>Mobile App Generates Data for the Energy Management</a>
                  </h3>
                  <p className={"mb-0"}>Sociis sit risus id. Sit facilisis dolor arcu, fermentum vestibulum arcu ele. Pulvinar at maecenas maecenas pharetra, tincidunt sollicitudin in in. </p>
                </div>
                <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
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
              </article>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                <div className={"card-body pb-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Software</a>
                    <span className={"fs-sm text-muted"}>May 24, 2023</span>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"blog-single.html"} className={"stretched-link"}>What the Software Stock Slump Means for the Market</a>
                  </h3>
                  <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>
                </div>
                <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>6</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>1</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>5</span>
                  </div>
                </div>
              </article>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                <div className={"card-body pb-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Startups</a>
                    <span className={"fs-sm text-muted"}>Sep 3, 2023</span>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"blog-single.html"} className={"stretched-link"}>5 Bad Landing Page Examples & How We Would Fix Them</a>
                  </h3>
                  <p className={"mb-0"}>Totam, soluta placeat hic adipisci reprehenderit iusto est nulla dolorum doloremque inventore suscipit consequuntur distinctio id.</p>
                </div>
                <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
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
                    <span className={"fs-sm"}>3</span>
                  </div>
                </div>
              </article>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                <div className={"card-body pb-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Technology</a>
                    <span className={"fs-sm text-muted"}>Aug 19, 2023</span>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"blog-single.html"} className={"stretched-link"}>Why UX Design Matters and How it Affects Ranking</a>
                  </h3>
                  <p className={"mb-0"}>Quaerat quos assumenda numquam dolorem, repellendus est, itaque sint et odio perferendis laudantium laboriosam.</p>
                </div>
                <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>5</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>3</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>9</span>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
        </div>
      </section>


      {/* Blog categories */}
      <section className={"container mb-lg-4 pb-5"}>

        {/* Category */}
        <article className={"mb-5 pt-5 border-top"}>

          {/* Category header */}
          <header className={"d-flex align-items-center justify-content-between mb-4"}>
            <span className={"badge bg-info shadow-info fs-base fw-normal"}>Digital</span>
            <a href={"#"} className={"btn btn-outline-primary ms-4"}>
              See all
              <i className={"bx bx-right-arrow-alt ms-1 fs-lg"}></i>
            </a>
          </header>

          {/* Category feed */}
          <ul className={"list-unstyled mb-0"}>

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>5 Bad Landing Page Examples & How We Would Fix Them</a>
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

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>How Agile is Your Forecasting Process?</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>Sep 3, 2023</div>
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

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>Inclusive Marketing: Why and How Does it Work?</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>Oct 9, 2023</div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-like fs-lg me-1"}></i>
                  <span className={"fs-sm"}>5</span>
                </div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-comment fs-lg me-1"}></i>
                  <span className={"fs-sm"}>1</span>
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-share-alt fs-lg me-1"}></i>
                  <span className={"fs-sm"}>2</span>
                </div>
              </div>
            </li>
          </ul>
        </article>


        {/* Category */}
        <article className={"mb-5 pt-5 border-top"}>

          {/* Category header */}
          <header className={"d-flex align-items-center justify-content-between mb-4"}>
            <span className={"badge bg-danger shadow-danger fs-base fw-normal"}>Technology</span>
            <a href={"#"} className={"btn btn-outline-primary ms-4"}>
              See all
              <i className={"bx bx-right-arrow-alt ms-1 me-n1 fs-lg"}></i>
            </a>
          </header>

          {/* Category feed */}
          <ul className={"list-unstyled mb-0"}>

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>This Long-Awaited Technology May Finally Change the World</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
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
                  <span className={"fs-sm"}>3</span>
                </div>
              </div>
            </li>

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>This Week in Search: New Limits and Exciting Features</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>Sep 16, 2023</div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-like fs-lg me-1"}></i>
                  <span className={"fs-sm"}>4</span>
                </div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-comment fs-lg me-1"}></i>
                  <span className={"fs-sm"}>7</span>
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-share-alt fs-lg me-1"}></i>
                  <span className={"fs-sm"}>2</span>
                </div>
              </div>
            </li>

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>Why UX Design Matters and How it Affects Ranking</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>Aug 19, 2023</div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-like fs-lg me-1"}></i>
                  <span className={"fs-sm"}>2</span>
                </div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-comment fs-lg me-1"}></i>
                  <span className={"fs-sm"}>0</span>
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-share-alt fs-lg me-1"}></i>
                  <span className={"fs-sm"}>0</span>
                </div>
              </div>
            </li>
          </ul>
        </article>


        {/* Category */}
        <article className={"mb-5 pt-5 border-top"}>

          {/* Category header */}
          <header className={"d-flex align-items-center justify-content-between mb-4"}>
            <span className={"badge bg-warning shadow-warning fs-base fw-normal"}>Marketing</span>
            <a href={"#"} className={"btn btn-outline-primary ms-4"}>
              See all
              <i className={"bx bx-right-arrow-alt ms-1 me-n1 fs-lg"}></i>
            </a>
          </header>

          {/* Category feed */}
          <ul className={"list-unstyled mb-0"}>

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>Five Effective Lead Generation Techniques For Your Business</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>Sep 10, 2023</div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-like fs-lg me-1"}></i>
                  <span className={"fs-sm"}>0</span>
                </div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-comment fs-lg me-1"}></i>
                  <span className={"fs-sm"}>4</span>
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-share-alt fs-lg me-1"}></i>
                  <span className={"fs-sm"}>1</span>
                </div>
              </div>
            </li>

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>Your Guide to Optimising A JavaScript-enabled Website</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>1 day ago</div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-like fs-lg me-1"}></i>
                  <span className={"fs-sm"}>3</span>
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

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>A Study on Smartwatch Design Qualities and People’s Preferences</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>12 hours ago</div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-like fs-lg me-1"}></i>
                  <span className={"fs-sm"}>8</span>
                </div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-comment fs-lg me-1"}></i>
                  <span className={"fs-sm"}>1</span>
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-share-alt fs-lg me-1"}></i>
                  <span className={"fs-sm"}>3</span>
                </div>
              </div>
            </li>
          </ul>
        </article>


        {/* Category */}
        <article className={"mb-5 pt-5 border-top"}>

          {/* Category header */}
          <header className={"d-flex align-items-center justify-content-between mb-4"}>
            <span className={"badge bg-success shadow-success fs-base fw-normal"}>Startups</span>
            <a href={"#"} className={"btn btn-outline-primary ms-4"}>
              See all
              <i className={"bx bx-right-arrow-alt ms-1 me-n1 fs-lg"}></i>
            </a>
          </header>

          {/* Category feed */}
          <ul className={"list-unstyled mb-0"}>

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>Does Brand Activism Impact Earning Potential?</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>Sep 3, 2023</div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-like fs-lg me-1"}></i>
                  <span className={"fs-sm"}>3</span>
                </div>
                <div className={"d-flex align-items-center me-3"}>
                  <i className={"bx bx-comment fs-lg me-1"}></i>
                  <span className={"fs-sm"}>9</span>
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-share-alt fs-lg me-1"}></i>
                  <span className={"fs-sm"}>1</span>
                </div>
              </div>
            </li>

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>The Ultimate Guide to On-Page SEO</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>Aug 19, 2023</div>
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

            {/* Item */}
            <li className={"mb-4"}>
              <h3 className={"h4 mb-2"}>
                <a href={"blog-single.html"}>Brand Analysis: Second Step to the Brand Identity</a>
              </h3>
              <div className={"d-flex align-items-center text-muted pt-1"}>
                <div className={"fs-sm border-end pe-3 me-3"}>May 24, 2023</div>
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
                  <span className={"fs-sm"}>3</span>
                </div>
              </div>
            </li>
          </ul>
        </article>
      </section>


      {/* Subscription CTA */}
      <section className={"py-5 bg-secondary mt-n4 mt-md-0"}>
        <div className={"container py-md-3 py-lg-5"}>
          <div className={"row justify-content-center"}>
            <div className={"col-xl-8 col-lg-9 col-md-11"}>
              <h2 className={"h1 d-md-inline-block position-relative mb-md-5 mb-sm-4 text-sm-start text-center"}>
                Don't Want to Miss Anything?
  
                {/* Arrow shape */}
                <svg className={"d-md-block d-none position-absolute top-0 ms-4 ps-1"} style={{ "left": "100%" }} xmlns={"http://www.w3.org/2000/svg"} width={65} height={68} fill={"#6366f1"}><path d={"M53.9527 51.0012c8.396-10.5668 2.0302-26.0134-11.7481-26.7511-.6899-.0646-1.4612.0015-2.1258.0431.1243 9.0462-4.1714 18.8896-11.5618 21.3814-6.6695 2.2133-10.3337-4.2224-7.5813-9.676 3.2966-6.4755 9.103-11.8504 16.1678-13.8189-.5654-5.6953-3.3436-10.7672-9.485-12.48517C17.2678 6.8204 6.49364 16.3681 4.98841 26.127c-.09276 1.0297-1.68569.9497-1.59293-.0801C3.98732 12.9139 19.7395 2.55212 31.9628 8.5787c4.7253 2.3813 7.2649 7.3963 7.9368 13.067 7.4237-.9311 14.5154 3.3683 18.3422 9.5422 4.3988 7.1623 2.3584 15.1401-2.6322 21.1108-.7826.9653-2.3331-.3572-1.6569-1.2975zM26.7754 32.1845c-1.9411 2.2411-4.076 5.0872-4.3542 8.1764-.3036 2.9829 3.7601 3.0525 5.4905 2.7645 2.1568-.3863 3.7221-2.3164 4.8863-4.0419 2.6228-3.6308 4.3657-9.0752 4.4844-14.2563-4.0808 1.279-7.6514 4.2327-10.507 7.3573zm24.6311 25.592c-.7061-2.9738-1.2243-6.1031-1.1591-9.143.0423-1.242 1.767-1.0805 1.8313.1372.1284 2.435.815 4.8532 1.4764 7.1651l4.1619-1.4098c1.0153-.4586 2.4373-1.5714 3.6544-1.1804.6087.1954.7347.7264.6475 1.3068-.2302 1.3976-2.4683 1.9147-3.5901 2.398-1.8429.7619-3.6293 1.2865-5.5477 1.7298-.6391.1476-1.3233-.3665-1.4746-1.0037z"}></path></svg>
              </h2>
  
              {/* Title + checkboxes */}
              <div className={"row gy-4 align-items-center mb-lg-5 mb-4 pb-3"}>
                <div className={"col-md-3"}>
                  <h3 className={"h5 mb-0 text-sm-start text-center"}>Sign up for Newsletters</h3>
                </div>
                <div className={"col-md-9"}>
                  <div className={"row row-cols-sm-3 row-cols-2 gy-2"}>
                    <div className={"col"}>
                      <div className={"form-check mb-0"}>
                        <input type={"checkbox"} id={"s-daily-newsletter"} className={"form-check-input"} />
                        <label htmlFor={"s-daily-newsletter"} className={"form-check-label"}>Daily Newsletter</label>
                      </div>
                    </div>
                    <div className={"col"}>
                      <div className={"form-check mb-0"}>
                        <input type={"checkbox"} id={"s-advertising-updates"} className={"form-check-input"} defaultChecked />
                        <label htmlFor={"s-advertising-updates"} className={"form-check-label"}>Advertising Updates</label>
                      </div>
                    </div>
                    <div className={"col"}>
                      <div className={"form-check mb-0"}>
                        <input type={"checkbox"} id={"s-week-in-review"} className={"form-check-input"} />
                        <label htmlFor={"s-week-in-review"} className={"form-check-label"}>Week in Review</label>
                      </div>
                    </div>
                    <div className={"col"}>
                      <div className={"form-check mb-0"}>
                        <input type={"checkbox"} id={"s-event-updates"} className={"form-check-input"} />
                        <label htmlFor={"s-event-updates"} className={"form-check-label"}>Event Updates</label>
                      </div>
                    </div>
                    <div className={"col"}>
                      <div className={"form-check mb-0"}>
                        <input type={"checkbox"} id={"s-startups-weekly"} className={"form-check-input"} />
                        <label htmlFor={"s-startups-weekly"} className={"form-check-label"}>Startups Weekly</label>
                      </div>
                    </div>
                    <div className={"col"}>
                      <div className={"form-check mb-0"}>
                        <input id={"s-podcasts"} type={"checkbox"} className={"form-check-input"} />
                        <label htmlFor={"s-podcasts"} className={"form-check-label"}>Podcasts</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  
              {/* Email field */}
              <form className={"d-flex flex-sm-row flex-column mb-3 needs-validation"} noValidate>
                <div className={"input-group me-sm-3 mb-sm-0 mb-3"}>
                  <input type={"email"} className={"form-control form-control-lg rounded-3 ps-5"} placeholder={"Your email"} required />
                  <i className={"bx bx-envelope position-absolute start-0 top-50 translate-middle-y ms-3 zindex-5 fs-5 text-muted"}></i>
                  <div className={"invalid-tooltip position-absolute start-0 top-0 mt-n4"}>Please provide a valid email address!</div>
                </div>
                <button type={"submit"} className={"btn btn-lg btn-primary"}>Subscribe *</button>
              </form>
              <div className={"form-text fs-sm text-sm-start text-center"}>
                * Yes, I agree to the <a href={"#"}>terms</a> and <a href={"#"}>privacy policy</a>.
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark pt-5 pb-4 pb-lg-5"} data-bs-theme={"dark"}>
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
