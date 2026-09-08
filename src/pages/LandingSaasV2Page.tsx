import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-saas-v2.html. Original HTML was not modified. */
export default function LandingSaasV2Page(): JSX.Element {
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
      <header className={"header navbar navbar-expand-lg navbar-dark position-absolute navbar-sticky"}>
        <div className={"container px-3"}>
          <a href={"index.html"} className={"navbar-brand pe-3"}>
            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
            Silicon
          </a>
          <div id={"navbarNav"} className={"offcanvas offcanvas-end bg-dark"}>
            <div className={"offcanvas-header border-bottom border-light"}>
              <h5 className={"offcanvas-title text-white"}>Menu</h5>
              <button type={"button"} className={"btn-close btn-close-white"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
            </div>
            <div className={"offcanvas-body"}>
              <ul className={"navbar-nav me-auto mb-2 mb-lg-0"}>
                <li className={"nav-item dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"} aria-current={"page"}>Landings</a>
                  <div className={"dropdown-menu dropdown-menu-dark p-0"}>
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
                  <div className={"dropdown-menu dropdown-menu-dark"}>
                    <div className={"d-lg-flex pt-lg-3"}>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"text-light px-3 mb-2"}>About</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"about-v1.html"} className={"dropdown-item py-1"}>About v.1</a></li>
                          <li><a href={"about-v2.html"} className={"dropdown-item py-1"}>About v.2</a></li>
                          <li><a href={"about-v3.html"} className={"dropdown-item py-1"}>About v.3</a></li>
                        </ul>
                        <h6 className={"text-light px-3 mb-2"}>Blog</h6>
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
                        <h6 className={"text-light px-3 mb-2"}>Portfolio</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"portfolio-grid.html"} className={"dropdown-item py-1"}>Grid View</a></li>
                          <li><a href={"portfolio-list.html"} className={"dropdown-item py-1"}>List View</a></li>
                          <li><a href={"portfolio-slider.html"} className={"dropdown-item py-1"}>Slider View</a></li>
                          <li><a href={"portfolio-courses.html"} className={"dropdown-item py-1"}>Courses</a></li>
                          <li><a href={"portfolio-single-project.html"} className={"dropdown-item py-1"}>Single Project</a></li>
                          <li><a href={"portfolio-single-course.html"} className={"dropdown-item py-1"}>Single Course</a></li>
                        </ul>
                        <h6 className={"text-light px-3 mb-2"}>Services</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"services-v1.html"} className={"dropdown-item py-1"}>Services v.1</a></li>
                          <li><a href={"services-v2.html"} className={"dropdown-item py-1"}>Services v.2</a></li>
                          <li><a href={"services-single-v1.html"} className={"dropdown-item py-1"}>Service Details v.1</a></li>
                          <li><a href={"services-single-v2.html"} className={"dropdown-item py-1"}>Service Details v.2</a></li>
                        </ul>
                      </div>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"text-light px-3 mb-2"}>Pricing</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"pricing.html"} className={"dropdown-item py-1"}>Pricing Page</a></li>
                        </ul>
                        <h6 className={"text-light px-3 mb-2"}>Contacts</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"contacts-v1.html"} className={"dropdown-item py-1"}>Contacts v.1</a></li>
                          <li><a href={"contacts-v2.html"} className={"dropdown-item py-1"}>Contacts v.2</a></li>
                          <li><a href={"contacts-v3.html"} className={"dropdown-item py-1"}>Contacts v.3</a></li>
                        </ul>
                        <h6 className={"text-light px-3 mb-2"}>Specialty</h6>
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
                  <ul className={"dropdown-menu dropdown-menu-dark"}>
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
            <div className={"offcanvas-header border-top border-light"}>
              <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary w-100"} target={"_blank"} rel={"noopener"}>
                <i className={"bx bx-cart fs-4 lh-1 me-1"}></i>
                 Buy now
              </a>
            </div>      
          </div>
          <div className={"pe-lg-1 ms-auto me-4"} data-bs-theme={"dark"}>
            <div className={"form-check form-switch mode-switch"} data-bs-toggle={"mode"}>
              <input type={"checkbox"} className={"form-check-input"} id={"theme-mode"} />
              <label className={"form-check-label d-none d-sm-block"} htmlFor={"theme-mode"}>Light</label>
              <label className={"form-check-label d-none d-sm-block"} htmlFor={"theme-mode"}>Dark</label>
            </div>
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
      <section className={"position-relative overflow-hidden"}>
        <div className={"position-relative bg-dark zindex-4 pt-lg-3 pt-xl-5"}>
  
          {/* Text */}
          <div className={"container zindex-5 pt-5"}>
            <div className={"row justify-content-center text-center pt-4 pb-sm-2 py-lg-5"}>
              <div className={"col-xl-8 col-lg-9 col-md-10 py-5"}>
                <h1 className={"display-4 text-light pt-sm-2 pb-1 pb-sm-3 mb-3"}>Task Management Assistant You Gonna Love</h1>
                <p className={"fs-lg text-light opacity-70 pb-2 pb-sm-0 mb-4 mb-sm-5"}>We offer you a new generation of task and project management system. Plan, manage and track all your tasks in one flexible software!</p>
                <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Get early access</a>
              </div>
            </div>
          </div>
  
          {/* Bottom shape */}
          <div className={"d-flex position-absolute top-100 start-0 w-100 overflow-hidden mt-n4 mt-sm-n1"} style={{ "color": "var(--si-dark)" }}>
            <div className={"position-relative start-50 translate-middle-x flex-shrink-0"} style={{ "width": "3788px" }}>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={3788} height={144} viewBox={"0 0 3788 144"}><path fill={"currentColor"} d={"M0,0h3788.7c-525,90.2-1181.7,143.9-1894.3,143.9S525,90.2,0,0z"}></path></svg>
            </div>
          </div>
          <div className={"d-none d-lg-block"} style={{ "height": "300px" }}></div>
          <div className={"d-none d-md-block d-lg-none"} style={{ "height": "150px" }}></div>
        </div>
        <div className={"position-relative zindex-5 mx-auto"} style={{ "maxWidth": "1250px", "transform": "translateZ(-100px)" }}>
          <div className={"d-none d-lg-block"} style={{ "marginTop": "-300px" }}></div>
          <div className={"d-none d-md-block d-lg-none"} style={{ "marginTop": "-150px" }}></div>
            
          {/* Parallax (3D Tilt) gfx */}
          <div className={"tilt-3d"} data-tilt={""} data-tilt-full-page-listening={""} data-tilt-max={"12"} data-tilt-perspective={"1200"}>
            <img src={"/assets/img/landing/saas-2/hero/layer01.png"} alt={"Dashboard"} />
            <div className={"tilt-3d-inner position-absolute top-0 start-0 w-100 h-100"}>
              <img src={"/assets/img/landing/saas-2/hero/layer02.png"} alt={"Cards"} />
            </div>
          </div>
        </div>
        <div className={"position-absolute top-0 start-0 w-100 h-100"} style={{ "backgroundColor": "rgba(255,255,255,.05)" }}></div>
      </section>
      

      {/* Features */}
      <section className={"position-relative py-5"}>
        <div className={"container position-relative zindex-5 pb-md-4 pt-md-2 pt-lg-3 pb-lg-5"}>
          <div className={"row justify-content-center text-center pb-3 mb-sm-2 mb-lg-3"}>
            <div className={"col-xl-6 col-lg-7 col-md-9"}>
              <h2 className={"h1 mb-lg-4"}>What Do You Get with Our Tool?</h2>
              <p className={"fs-lg text-muted mb-0"}>Make sure all your tasks are organized so you can set the priorities and focus on important.</p>
            </div>
          </div>
          <div className={"row row-cols-1 row-cols-sm-2 row-cols-md-3 g-0 pb-xl-3"}>

            {/* Item */}
            <div className={"col position-relative"}>
              <div className={"card border-0 bg-transparent rounded-0 p-md-1 p-xl-3"}>
                <div className={"d-table bg-secondary rounded-3 p-3 mx-auto mt-3 mt-md-4"}>
                  <img src={"/assets/img/landing/saas-2/features/comments.svg"} width={40} alt={"Comments"} />
                </div>
                <div className={"card-body text-center"}>
                  <h3 className={"h5 pb-1 mb-2"}>Comments on Tasks</h3>
                  <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo.</p>
                </div>
              </div>
              <hr className={"position-absolute top-0 end-0 w-1 h-100 d-none d-sm-block"} />
              <hr className={"position-absolute top-100 start-0 w-100 d-none d-sm-block"} />
            </div>

            {/* Item */}
            <div className={"col position-relative"}>
              <div className={"card border-0 bg-transparent rounded-0 p-md-1 p-xl-3"}>
                <div className={"d-table bg-secondary rounded-3 p-3 mx-auto mt-3 mt-md-4"}>
                  <img src={"/assets/img/landing/saas-2/features/analytics.svg"} width={40} alt={"Analytics"} />
                </div>
                <div className={"card-body text-center"}>
                  <h3 className={"h5 pb-1 mb-2"}>Tasks Analytics</h3>
                  <p className={"mb-0"}>Non imperdiet facilisis nulla tellus Morbi scelerisque eget adipiscing vulputate.</p>
                </div>
              </div>
              <hr className={"position-absolute top-0 end-0 w-1 h-100 d-none d-md-block"} />
              <hr className={"position-absolute top-100 start-0 w-100 d-none d-sm-block"} />
            </div>

            {/* Item */}
            <div className={"col position-relative"}>
              <div className={"card border-0 bg-transparent rounded-0 p-md-1 p-xl-3"}>
                <div className={"d-table bg-secondary rounded-3 p-3 mx-auto mt-3 mt-md-4"}>
                  <img src={"/assets/img/landing/saas-2/features/group.svg"} width={40} alt={"Group"} />
                </div>
                <div className={"card-body text-center"}>
                  <h3 className={"h5 pb-1 mb-2"}>Multiple Assignees</h3>
                  <p className={"mb-0"}>A elementum, imperdiet enim, pretium etiam facilisi in aenean quam mauris.</p>
                </div>
              </div>
              <hr className={"position-absolute top-0 end-0 w-1 h-100 d-none d-sm-block d-md-none"} />
              <hr className={"position-absolute top-100 start-0 w-100 d-none d-sm-block"} />
            </div>

            {/* Item */}
            <div className={"col position-relative"}>
              <div className={"card border-0 bg-transparent rounded-0 p-md-1 p-xl-3"}>
                <div className={"d-table bg-secondary rounded-3 p-3 mx-auto mt-3 mt-md-4"}>
                  <img src={"/assets/img/landing/saas-2/features/notifications.svg"} width={40} alt={"Notifications"} />
                </div>
                <div className={"card-body text-center"}>
                  <h3 className={"h5 pb-1 mb-2"}>Notifications</h3>
                  <p className={"mb-0"}>Diam, suspendisse velit cras ac. Lobortis diam volutpat, eget pellentesque viverra.</p>
                </div>
              </div>
              <hr className={"position-absolute top-0 end-0 w-1 h-100 d-none d-md-block"} />
              <hr className={"position-absolute top-100 start-0 w-100 d-none d-sm-block d-md-none"} />
            </div>
            
            {/* Item */}
            <div className={"col position-relative"}>
              <div className={"card border-0 bg-transparent rounded-0 p-md-1 p-xl-3"}>
                <div className={"d-table bg-secondary rounded-3 p-3 mx-auto mt-3 mt-md-4"}>
                  <img src={"/assets/img/landing/saas-2/features/tasks.svg"} width={40} alt={"Tasks"} />
                </div>
                <div className={"card-body text-center"}>
                  <h3 className={"h5 pb-1 mb-2"}>Sections & Subtasks</h3>
                  <p className={"mb-0"}>Mi feugiat hac id in. Sit elit placerat lacus nibh lorem ridiculus lectus.</p>
                </div>
              </div>
              <hr className={"position-absolute top-0 end-0 w-1 h-100 d-none d-sm-block"} />
            </div>

            {/* Item */}
            <div className={"col position-relative"}>
              <div className={"card border-0 bg-transparent rounded-0 p-md-1 p-xl-3"}>
                <div className={"d-table bg-secondary rounded-3 p-3 mx-auto mt-3 mt-md-4"}>
                  <img src={"/assets/img/landing/saas-2/features/security.svg"} width={40} alt={"Security"} />
                </div>
                <div className={"card-body text-center"}>
                  <h3 className={"h5 pb-1 mb-2"}>Data Security</h3>
                  <p className={"mb-0"}>Aliquam malesuada neque eget elit nulla vestibulum nunc cras.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"position-absolute top-0 start-0 w-100 h-100"} style={{ "backgroundColor": "rgba(255,255,255,.05)" }}></div>
      </section>


      {/* Light / Dark mode (Comparison slider) */}
      <section className={"d-flex w-100 position-relative overflow-hidden"}>
        <div className={"position-relative flex-xl-shrink-0 zindex-5 start-50 translate-middle-x"} style={{ "maxWidth": "1920px" }}>
          <div className={"mx-md-n5 mx-xl-0"}>
            <div className={"mx-n4 mx-sm-n5 mx-xl-0"}>
              <div className={"mx-n5 mx-xl-0"}>
                <img-comparison-slider className={"mx-n5 mx-xl-0"}>
                  <img slot={"first"} src={"/assets/img/landing/saas-2/dark-mode.jpg"} alt={"Dak Mode"} />
                  <img slot={"second"} src={"/assets/img/landing/saas-2/light-mode.jpg"} alt={"Light Mode"} />
                  <div slot={"handle"} style={{ "width": "36px" }}>
                    <svg className={"text-primary shadow-primary rounded-circle"} width={36} height={36} xmlns={"http://www.w3.org/2000/svg"} x={"0px"} y={"0px"} viewBox={"0 0 36 36"}><g><circle fill={"currentColor"} cx={"18"} cy={"18"} r={"18"}></circle></g><path fill={"#fff"} d={"M22.2,17.2h-8.3v-3.3L9.7,18l4.2,4.2v-3.3h8.3v3.3l4.2-4.2l-4.2-4.2V17.2z"}></path></svg>
                  </div>
                </img-comparison-slider>
              </div>
            </div>
          </div>
        </div>
        <div className={"position-absolute top-0 start-0 w-50 h-100 bg-dark"}></div>
        <div className={"position-absolute top-0 end-0 w-50 h-100"} style={{ "backgroundColor": "#f3f6ff" }}></div>
      </section>


      {/* Testimonials */}
      <section className={"container py-5 my-2 my-md-4 my-lg-5"}>
        <div className={"row pt-2 py-xl-3"}>
          <div className={"col-lg-3 col-md-4"}>
            <h2 className={"h1 text-center text-md-start mx-auto mx-md-0 pt-md-2"} style={{ "maxWidth": "300px" }}>What <br className={"d-none d-md-inline"} />People Say <br className={"d-none d-md-inline"} />About App:</h2>

            {/* Slider controls (Prev / next buttons) */}
            <div className={"d-flex justify-content-center justify-content-md-start pb-4 mb-2 pt-2 pt-md-4 mt-md-5"}>
              <button type={"button"} id={"prev-testimonial"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                <i className={"bx bx-chevron-left"}></i>
              </button>
              <button type={"button"} id={"next-testimonial"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                <i className={"bx bx-chevron-right"}></i>
              </button>
            </div>
          </div>
          <div className={"col-lg-9 col-md-8"}>
            <div className={"swiper mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"spaceBetween\": 8,\n              \"loop\": true,\n              \"navigation\": {\n                \"prevEl\": \"#prev-testimonial\",\n                \"nextEl\": \"#next-testimonial\"\n              },\n              \"breakpoints\": {\n                \"500\": {\n                  \"slidesPerView\": 2\n                },\n                \"1000\": {\n                  \"slidesPerView\": 2\n                },\n                \"1200\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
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
                      <img src={"/assets/img/avatar/16.jpg"} width={48} className={"rounded-circle"} alt={"Robert Fox"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Robert Fox</h6>
                        <span className={"fs-xs text-muted"}>Founder of Lorem Company</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
                    <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                      <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                        <i className={"bx bxs-quote-left"}></i>
                      </span>
                      <blockquote className={"card-body pb-3 mb-0"}>
                        <p className={"mb-0"}>Phasellus luctus nisi id orci condimentum, at cursus nisl vestibulum. Orci varius natoque penatibus et magnis dis parturient montes commodo.</p>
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
                      <img src={"/assets/img/avatar/08.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                        <span className={"fs-xs text-muted"}>CEO of Ipsum Company</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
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
                      <img src={"/assets/img/avatar/13.jpg"} width={48} className={"rounded-circle"} alt={"Jerome Bell"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Jerome Bell</h6>
                        <span className={"fs-xs text-muted"}>Founder of the Agency </span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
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
                        <i className={"bx bxs-star text-warning"}></i>
                      </div>
                    </div>
                    <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                      <img src={"/assets/img/avatar/09.jpg"} width={48} className={"rounded-circle"} alt={"Albert Flores"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Albert Flores</h6>
                        <span className={"fs-xs text-muted"}>CEO of Dolor Ltd.</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* App download CTA */}
      <section className={"container"}>
        <div className={"bg-secondary rounded-3 overflow-hidden py-5 px-4 ps-lg-0 pe-md-5 pe-lg-0"}>
          <div className={"row align-items-center py-sm-2"}>

            {/* Parallax gfx */}
            <div className={"col-md-7 col-lg-6 offset-xl-1"}>
              <div className={"position-relative mx-auto mb-5 m-md-0"} style={{ "maxWidth": "526px" }}>
                <img src={"/assets/img/landing/saas-2/device.png"} className={"d-block"} alt={"Device"} />
                <div className={"rellax d-block position-absolute top-0 end-0 w-100 mt-md-4 me-md-n5"} data-rellax-percentage={"0.5"} data-rellax-vertical-scroll-axis={"xy"} data-rellax-horizontal-speed={"0.6"} data-rellax-vertical-speed={"-0.6"} data-disable-parallax-down={"md"}>
                  <img src={"/assets/img/landing/saas-2/screen.png"} alt={"App Screen"} />
                </div>
              </div>
            </div>

            {/* Text + Download buttons */}
            <div className={"col-xl-4 col-md-5 mt-n2 mt-md-0"}>
              <h2 className={"h1 text-center text-md-start mb-4 mb-lg-5"}>Download Our App for Any Devices:</h2>
              <div className={"row"}>
                <div className={"col-sm-6 col-md-12 pb-4 pb-sm-0"}>
                  <div className={"row row-cols-1 row-cols-lg-2 align-items-end text-center text-md-start pb-md-4 mb-lg-3"}>
                    <div className={"col mb-3 mb-lg-0"}>
                      <p className={"text-muted mb-1"}>App Store</p>
                      <div className={"text-nowrap fs-sm pb-lg-1 mb-2"}>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                      </div>
                      <h3 className={"h4 mb-1"}>Editor's Choice</h3>
                      <p className={"mb-0"}>rating 4.7, 187K+ reviews</p>
                    </div>
                    <div className={"col d-lg-flex justify-content-end"}>
                      <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2"}>
                        <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
                        <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
                      </a>        
                    </div>
                  </div>
                </div>
                <div className={"col-sm-6 col-md-12"}>
                  <div className={"row row-cols-1 row-cols-lg-2 align-items-end text-center text-md-start"}>
                    <div className={"col mb-3 mb-lg-0"}>
                      <p className={"text-muted mb-1"}>Google Play</p>
                      <div className={"text-nowrap fs-sm pb-lg-1 mb-2"}>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                      </div>
                      <h3 className={"h4 mb-1"}>App of the Day</h3>
                      <p className={"mb-0"}>rating 4.8, 30K+ reviews</p>
                    </div>
                    <div className={"col d-lg-flex justify-content-end"}>
                      <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2"}>
                        <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
                        <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
                      </a>               
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Pricing */}
      <section className={"container pt-5"}>
        <div className={"row justify-content-center text-center pt-2 pt-md-4 pt-lg-5 pb-4 pb-lg-5 mb-1"}>
          <div className={"col-xl-6 col-lg-7 col-md-9 col-sm-11 pt-xl-3"}>
            <h2 className={"h1 mb-lg-4"}>Transparent Pricing for You</h2>
            <p className={"fs-lg text-muted mb-0"}>Varius sed maecenas massa dictum viverra in. Viverra vel in elit, vivamus dui interdum. Nulla congue lobortis amet amet eleifend.</p>
          </div>
        </div>
        <div className={"table-responsive-lg"}>
          <div className={"d-flex align-items-center pb-4"}>
        
            {/* Pricing plan */}
            <div className={"bg-primary rounded-3 shadow-primary p-4"} style={{ "width": "36%", "minWidth": "18rem" }}>
              <div className={"card bg-transparent border-light py-3 py-sm-4 py-lg-5"}>
                <div className={"card-body text-light text-center"}>
                  <h3 className={"text-light mb-2"}>Team</h3>
                  <div className={"fs-lg opacity-70 pb-4 mb-3"}>Best for small teams</div>
                  <div className={"display-5 mb-1"}>$10</div>
                  <div className={"opacity-50 mb-5"}>per month</div>
                </div>
                <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                  <a href={"#"} className={"btn btn-light btn-lg shadow-secondary"}>Get started now</a>
                </div>
              </div>
            </div>
            <div className={"row flex-nowrap border rounded-3 rounded-start-0 shadow-sm g-0"} style={{ "width": "64%", "minWidth": "32rem" }}>
        
              {/* Pricing plan */}
              <div className={"col"}>
                <div className={"card bg-light h-100 border-0 border-end rounded-0 py-3 py-sm-4 py-lg-5"}>
                  <div className={"card-body text-center"}>
                    <h3 className={"mb-2"}>Company</h3>
                    <div className={"fs-lg pb-4 mb-3"}>Best for growing teams</div>
                    <div className={"display-5 text-dark mb-1"}>$25</div>
                    <div className={"text-muted mb-5"}>per month</div>
                  </div>
                  <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                    <a href={"#"} className={"btn btn-outline-primary btn-lg"}>Get started now</a>
                  </div>
                </div>
              </div>
        
              {/* Pricing plan */}
              <div className={"col"}>
                <div className={"card bg-light h-100 border-0 rounded-start-0 py-3 py-sm-4 py-lg-5"}>
                  <div className={"card-body text-center"}>
                    <h3 className={"mb-2"}>Enterprise</h3>
                    <div className={"fs-lg pb-4 mb-3"}>Best for large teams</div>
                    <div className={"display-5 text-dark mb-1"}>$50</div>
                    <div className={"text-muted mb-5"}>per month</div>
                  </div>
                  <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                    <a href={"#"} className={"btn btn-outline-primary btn-lg"}>Get started now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Integrations */}
      <section className={"container mt-n1 mt-md-0 py-5"}>
        <div className={"row justify-content-center text-center pt-md-3 pb-4 py-lg-5 mb-1"}>
          <div className={"col-xl-8 col-lg-9 col-md-10"}>
            <h2 className={"h1 mb-lg-4"}>Integrate Top Work Tools</h2>
            <p className={"fs-lg text-muted mb-0"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin volutpat mollis egestas. Nam luctus facilisis ultrices. Pellentesque volutpat ligula est. Mattis fermentum, at nec lacus.</p>
          </div>
        </div>
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-2 g-sm-3 g-lg-4 pb-md-3 pb-lg-5"}>
          
          {/* Item */}
          <div className={"col"}>
            <div className={"card card-body card-hover bg-light border-0"}>
              <img src={"/assets/img/brands/google.svg"} className={"d-block mb-4"} width={56} alt={"Google"} />
              <p className={"mb-0"}>Lorem magnis pretium sed curabitur nunc facilisi nunc cursus sagittis pretium.</p>
            </div>
          </div>
          
          {/* Item */}
          <div className={"col"}>
            <div className={"card card-body card-hover bg-light border-0"}>
              <img src={"/assets/img/brands/zoom.svg"} className={"d-block mb-4"} width={56} alt={"Zoom"} />
              <p className={"mb-0"}>In eget a mauris quis. Tortor dui tempus quis integer est sit natoque placerat dolor.</p>
            </div>
          </div>
          
          {/* Item */}
          <div className={"col"}>
            <div className={"card card-body card-hover bg-light border-0"}>
              <img src={"/assets/img/brands/slack.svg"} className={"d-block mb-4"} width={56} alt={"Slack"} />
              <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo.</p>
            </div>
          </div>
          
          {/* Item */}
          <div className={"col"}>
            <div className={"card card-body card-hover bg-light border-0"}>
              <img src={"/assets/img/brands/gmail.svg"} className={"d-block mb-4"} width={56} alt={"Gmail"} />
              <p className={"mb-0"}>Rutrum interdum tortor, sed at nulla. A cursus bibendum elit purus cras praesent.</p>
            </div>
          </div>
          
          {/* Item */}
          <div className={"col"}>
            <div className={"card card-body card-hover bg-light border-0"}>
              <img src={"/assets/img/brands/trello.svg"} className={"d-block mb-4"} width={56} alt={"Trello"} />
              <p className={"mb-0"}>Congue pellentesque amet, viverra curabitur quam diam scelerisque fermentum urna.</p>
            </div>
          </div>
          
          {/* Item */}
          <div className={"col"}>
            <div className={"card card-body card-hover bg-light border-0"}>
              <img src={"/assets/img/brands/mailchimp.svg"} className={"d-block mb-4"} width={56} alt={"Mailchimp"} />
              <p className={"mb-0"}>A elementum, imperdiet enim, pretium etiam facilisi in aenean quam mauris integer.</p>
            </div>
          </div>
          
          {/* Item */}
          <div className={"col"}>
            <div className={"card card-body card-hover bg-light border-0"}>
              <img src={"/assets/img/brands/dropbox.svg"} className={"d-block mb-4"} width={56} alt={"Dropbox"} />
              <p className={"mb-0"}>Ut in turpis consequat odio diam lectus elementum. Est faucibus blandit platea.</p>
            </div>
          </div>
          
          {/* Item */}
          <div className={"col"}>
            <div className={"card card-body card-hover bg-light border-0"}>
              <img src={"/assets/img/brands/evernote.svg"} className={"d-block mb-4"} width={56} alt={"Evernote"} />
              <p className={"mb-0"}>Faucibus cursus maecenas lorem cursus nibh. Sociis sit risus id. Sit facilisis dolor arcu.</p>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className={"bg-secondary py-5"}>
        <div className={"container text-center py-1 py-md-4 py-lg-5"}>
          <h2 className={"h1 mb-4"}>Ready to Get Started?</h2>
          <p className={"lead pb-3 mb-3"}>Organize your tasks with a 14-day free trial</p>
          <a href={"#"} className={"btn btn-primary shadow-primary btn-lg mb-1"}>Get started</a>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark pt-5 pb-4 pb-lg-5"} data-bs-theme={"dark"}>
      <div className={"container text-center pt-lg-3"}>
        <div className={"navbar-brand justify-content-center text-dark mb-2 mb-lg-4"}>
          <img src={"/assets/img/logo.svg"} className={"me-2"} width={60} alt={"Silicon"} />
          <span className={"fs-4"}>Silicon</span>
        </div>
        <ul className={"nav justify-content-center pt-3 pb-4 pb-lg-5"}>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Home</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Features</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Overview</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Blog</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Contacts</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Account</a></li>
        </ul>
        <div className={"d-flex flex-column flex-sm-row justify-content-center"}>
          <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 me-sm-4 mb-3"}>
            <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
            <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
          </a>
          <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 mb-3"}>
            <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
            <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
          </a>
        </div>
        <div className={"d-flex justify-content-center pt-4 mt-lg-3"}>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook mx-2"} aria-label={"Facebook"}>
            <i className={"bx bxl-facebook"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram mx-2"} aria-label={"Instagram"}>
            <i className={"bx bxl-instagram"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter mx-2"} aria-label={"Twitter"}>
            <i className={"bx bxl-twitter"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-youtube mx-2"} aria-label={"YouTube"}>
            <i className={"bx bxl-youtube"}></i>
          </a>
        </div>
        <p className={"nav d-block fs-sm text-center pt-5 mt-lg-4 mb-0"}>
          <span className={"text-light opacity-60"}>© All rights reserved. Made by </span>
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
