import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/blog-podcast.html. Original HTML was not modified. */
export default function BlogPodcastPage(): JSX.Element {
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
      <nav className={"container pt-4 mt-lg-3"} aria-label={"breadcrumb"}>
        <ol className={"breadcrumb mb-0"}>
          <li className={"breadcrumb-item"}>
            <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
          </li>
          <li className={"breadcrumb-item"}>
            <a href={"blog-grid-with-sidebar.html"}>Blog</a>
          </li>
          <li className={"breadcrumb-item active"} aria-current={"page"}>Podcast</li>
        </ol>
      </nav>


      {/* Post title + Meta */}
      <section className={"container mt-4 mb-5 pt-2 pb-lg-5"}>
        <div className={"row gy-4"}>
          <div className={"col-lg-7 col-md-6"}>
            <img src={"/assets/img/blog/podcasts/06.jpg"} alt={"Cover"} className={"rounded-3"} />
          </div>
          <div className={"col-lg-5 col-md-6"}>
            <div className={"ms-xl-5 ms-lg-4 ps-xxl-34"}>
              <h3 className={"h6 mb-2"}>
                <svg className={"me-2 mt-n1"} xmlns={"http://www.w3.org/2000/svg"} width={24} height={25} fill={"none"}><path d={"M20 12.5003v-1.707c0-4.44199-3.479-8.16099-7.755-8.28999-2.204-.051-4.251.736-5.816 2.256S4 8.31831 4 10.5003v2c-1.103 0-2 .897-2 2v4c0 1.103.897 2 2 2h2v-10c0-1.63699.646-3.16599 1.821-4.30599s2.735-1.739 4.363-1.691c3.208.096 5.816 2.918 5.816 6.28999v9.707h2c1.103 0 2-.897 2-2v-4c0-1.103-.897-2-2-2z"} fill={"url(#A)"}></path><path d={"M7 12.5003h2v8H7v-8zm8 0h2v8h-2v-8z"} fill={"url(#A)"}></path><defs><linearGradient id={"A"} x1={"2"} y1={"11.5437"} x2={"22"} y2={"11.5437"} gradientUnits={"userSpaceOnUse"}><stop offset={"0"} stopColor={"#6366f1"}></stop><stop offset={".5"} stopColor={"#8b5cf6"}></stop><stop offset={"1"} stopColor={"#d946ef"}></stop></linearGradient></defs></svg>
                Podcast
              </h3>
              <h1 className={"display-5 pb-md-3"}>How to Choose a Fantastic SEO Agency</h1>
              <div className={"d-flex align-items-center flex-wrap text-muted mb-lg-5 mb-md-4 mb-3"}>
                <div className={"fs-xs border-end pe-3 me-3 mb-2"}>
                  <span className={"badge bg-faded-primary text-primary fs-base"}>Startups</span>
                </div>
                <div className={"fs-sm border-end pe-3 me-3 mb-2"}>10 hours ago</div>
                <div className={"d-flex mb-2"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-base me-1"}></i>
                    <span className={"fs-sm"}>18</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-base me-1"}></i>
                    <span className={"fs-sm"}>4</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-base me-1"}></i>
                    <span className={"fs-sm"}>2</span>
                  </div>
                </div>
              </div>
              <p className={"mb-0 fs-lg"}>Massa massa sapien tristique cras enim. Diam at tempus tempus iaculis mattis et. Platea facilisis cursus congue diam in amet. Velit urna cras leo viverra mauris aenean arcu, cursus. Commodo rhoncus sit vulputate maecenas augue amet arcu libero. Lobortis enim, ut dui rutrum tempor at rutrum aenean pharetra. Quis vulputate egestas sed arcu.</p>
            </div>
          </div>
        </div>
      </section>


      {/* Post content */}
      <section className={"container mb-5 pb-lg-5"}>
        <div className={"row gy-md-5 gy-4"}>

          {/* Author */}
          <div className={"col-lg-3 col-md-4 order-md-2 position-relative"}>
            <div className={"sticky-top ms-xxl-5 ps-lg-4"} style={{ "top": "105px !important" }}>
              <div className={"d-flex align-items-center position-relative mb-lg-5 mb-4"}>
                <img src={"/assets/img/avatar/06.jpg"} className={"rounded-circle me-3"} width={60} alt={"Avatar"} />
                <div>
                  <h4 className={"h6 mb-1"}>Hosted by</h4>
                  <a href={"#"} className={"fw-semibold stretched-link"}>Jenny Wilson</a>
                </div>
              </div>
              <button type={"button"} className={"btn btn-lg btn-outline-secondary mb-3"}>
                <i className={"bx bx-like me-2 lead"}></i>
                Like it
                <span className={"badge bg-primary shadow-primary ms-3"}>8</span>
              </button>
            </div>
          </div>

          {/* Player + Timeline */}
          <div className={"col-lg-9 col-md-8 order-md-1"}>
            <div className={"card p-lg-4 p-md-2 mb-4 mb-lg-5"}>

              {/* Audio player */}
              <div className={"audio-player card-body p-2 p-sm-4"}>
                <audio src={"/assets/audio/sample.wav"} preload={"auto"}></audio>
                <button type={"button"} className={"ap-play-button btn btn-icon btn-primary shadow-primary"} aria-label={"Play/pause"}></button>
                <span className={"ap-current-time flex-shr fw-medium mx-3 mx-lg-4"}>0:00</span>
                <input type={"range"} className={"ap-seek-slider"} max={"100"} defaultValue={"0"} />
                <span className={"ap-duration flex-shr fw-medium mx-3 mx-lg-4"}>0:00</span>
                <div className={"dropup"}>
                  <button type={"button"} className={"ap-volume-button btn btn-icon btn-secondary"} data-bs-toggle={"dropdown"} data-bs-auto-close={"outside"} aria-haspopup={"true"} aria-expanded={"false"} aria-label={"Volume"}>
                    <i className={"bx bx-volume-full"}></i>
                  </button>
                  <div className={"dropdown-menu dropdown-menu-dark my-1"}>
                    <input type={"range"} className={"ap-volume-slider"} max={"100"} defaultValue={"100"} />
                  </div>
                </div>
                <a href={"/assets/audio/sample.wav"} download={"audio-sample"} className={"btn btn-icon btn-secondary ms-2"} aria-label={"Download"}>
                  <i className={"bx bx-download"}></i>
                </a>
              </div>
            </div>
            <h3 className={"h4 mb-4 pt-2 pt-md-0"}>Timeline</h3>
            <ul className={"list-unstyled mb-0"}>
              <li className={"d-flex mb-2"}>
                <span className={"flex-shrink-0 fw-medium text-nowrap me-2"} style={{ "width": "80px" }}>00:05:12</span>
                Diam erat molestie duis auctor sit quis.
              </li>
              <li className={"d-flex mb-2"}>
                <span className={"flex-shrink-0 fw-medium text-nowrap me-2 text-primary"} style={{ "width": "80px" }}>00:28:19</span>
                Non mi eget molestie pretium commodo urna duis facilisis turpis.
              </li>
              <li className={"d-flex mb-2"}>
                <span className={"flex-shrink-0 fw-medium text-nowrap me-2"} style={{ "width": "80px" }}>00:45:37</span>
                Sit placerat adipiscing interdum libero neque, aliquam nec imperdiet ullamcorper.
              </li>
              <li className={"d-flex mb-2"}>
                <span className={"flex-shrink-0 fw-medium text-nowrap me-2"} style={{ "width": "80px" }}>00:56:04</span>
                Pulvinar eu porttitor nulla morbi varius tristique leo.
              </li>
              <li className={"d-flex mb-2"}>
                <span className={"flex-shrink-0 fw-medium text-nowrap me-2"} style={{ "width": "80px" }}>01:32:17</span>
                Cras et gravida iaculis vel at quis euismod.
              </li>
              <li className={"d-flex mb-2"}>
                <span className={"flex-shrink-0 fw-medium text-nowrap me-2"} style={{ "width": "80px" }}>01:50:43</span>
                Volutpat malesuada nulla lectus justo tempus est sollicitudin.
              </li>
            </ul>
          </div>
        </div>
      </section>


      {/* Post comments */}
      <section className={"container mb-4 pb-lg-3"}>
        <h2 className={"h1"}>4 comments</h2>
        <div className={"row"}>

          {/* Comments */}
          <div className={"col-lg-9"}>

            {/* Comment */}
            <div className={"py-4"}>
              <div className={"d-flex align-items-center justify-content-between pb-2 mb-1"}>
                <div className={"d-flex align-items-center me-3"}>
                  <img src={"/assets/img/avatar/03.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  <div className={"ps-3"}>
                    <h6 className={"fw-semibold mb-0"}>Esther Howard</h6>
                    <span className={"fs-sm text-muted"}>4 mins ago</span>
                  </div>
                </div>
                <a href={"#"} className={"nav-link fs-sm px-0"}>
                  <i className={"bx bx-share fs-lg me-2"}></i>
                  Reply
                </a>
              </div>
              <p className={"mb-0"}>Nibh enim porta ut augue felis, donec sit luctus. Quis ullamcorper dolor sit mauris. Hendrerit eu libero, eu tristique sodales ultrices etiam adipiscing. Donec viverra sodales arcu gravida nibh at. Neque lobortis quis porta integer et placerat lectus scelerisque. Velit eget malesuada morbi faucibus at sed euismod. Tortor, eu ut id tincidunt leo placerat luctus.</p>
            </div>

            <hr className={"my-2"} />

            {/* Comment */}
            <div className={"py-4"}>
              <div className={"d-flex align-items-center justify-content-between pb-2 mb-1"}>
                <div className={"d-flex align-items-center me-3"}>
                  <img src={"/assets/img/avatar/02.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  <div className={"ps-3"}>
                    <h6 className={"fw-semibold mb-0"}>Ralph Edwards</h6>
                    <span className={"fs-sm text-muted"}>September 9 at 12:48</span>
                  </div>
                </div>
                <a href={"#"} className={"nav-link fs-sm px-0"}>
                  <i className={"bx bx-share fs-lg me-2"}></i>
                  Reply
                </a>
              </div>
              <p className={"mb-0 pb-2"}>Eget amet, ac scelerisque tellus sed. Sapien duis sit neque pulvinar. Est sit aenean nisl etiam donec mattis ut diam. Luctus massa eu nunc aliquam viverra tempus, eu amet, luctus. Ac faucibus vestibulum eu lacus. Ullamcorper sem ultrices tincidunt pharetra?</p>

              {/* Comment reply */}
              <div className={"position-relative ps-4 mt-4"}>
                <span className={"position-absolute top-0 start-0 w-1 h-100 bg-primary"}></span>
                <div className={"d-flex align-items-center justify-content-between ps-3 pb-2 mb-1"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <img src={"/assets/img/avatar/05.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                    <div className={"ps-3"}>
                      <h6 className={"fw-semibold mb-0"}>Albert Flores</h6>
                      <span className={"fs-sm text-muted"}>16 hours ago</span>
                    </div>
                  </div>
                  <a href={"#"} className={"nav-link fs-sm px-0"}>
                    <i className={"bx bx-share fs-lg me-2"}></i>
                    Reply
                  </a>
                </div>
                <p className={"ps-3 mb-0"}><a href={"#"} className={"fw-semibold text-decoration-none"}>@Ralph Edwards</a> Vulputate malesuada amet, consequat ullamcorper. Orci, cras maecenas in sit purus pellentesque. Ridiculus blandit pellentesque eget arcu morbi nisl. Morbi volutpat adipiscing sapien sed ut tempor.</p>
              </div>
            </div>

            <hr className={"my-2"} />

            {/* Comment */}
            <div className={"py-4"}>
              <div className={"d-flex align-items-center justify-content-between pb-2 mb-1"}>
                <div className={"d-flex align-items-center me-3"}>
                  <img src={"/assets/img/avatar/07.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  <div className={"ps-3"}>
                    <h6 className={"fw-semibold mb-0"}>Cameron Williamson</h6>
                    <span className={"fs-sm text-muted"}>March 24 at 8:20</span>
                  </div>
                </div>
                <a href={"#"} className={"nav-link fs-sm px-0"}>
                  <i className={"bx bx-share fs-lg me-2"}></i>
                  Reply
                </a>
              </div>
              <p className={"mb-0"}>Mattis id ut sed arcu metus elit faucibus condimentum aliquam. Nam adipiscing diam et suspendisse. Sagittis massa maecenas laoreet nulla amet nunc sagittis, pulvinar neque. Duis imperdiet ipsum suspendisse massa lectus habitasse. Id ante volutpat hendrerit augue parturient eget. Ac vitae posuere leo morbi vitae at hac lectus. Nibh neque quam quis amet mattis sit. Faucibus risus at sit tempus ut.</p>
            </div>
          </div>
        </div>
      </section>


      {/* Comment form + Subscription */}
      <section className={"container mb-4 pb-2 mb-md-5 pb-lg-5"}>
        <div className={"row gy-5"}>

          {/* Comment form */}
          <div className={"col-lg-9"}>
            <div className={"card p-md-5 p-4 border-0 bg-secondary"}>
              <div className={"card-body w-100 mx-auto px-0"} style={{ "maxWidth": "746px" }}>
                <h2 className={"mb-4 pb-3"}>Leave a Comment</h2>
                <form className={"row gy-4 needs-validation"} noValidate>
                  <div className={"col-sm-6 col-12"}>
                    <label htmlFor={"c-name"} className={"form-label fs-base"}>Name</label>
                    <input id={"c-name"} type={"text"} className={"form-control form-control-lg"} required />
                    <span className={"invalid-tooltip"}>Please, enter your name.</span>
                  </div>
                  <div className={"col-sm-6 col-12"}>
                    <label htmlFor={"c-email"} className={"form-label fs-base"}>Email</label>
                    <input id={"c-email"} type={"email"} className={"form-control form-control-lg"} required />
                    <span className={"invalid-tooltip"}>Please, provide a valid email address.</span>
                  </div>
                  <div className={"col-12"}>
                    <label htmlFor={"c-comment"} className={"form-label fs-base"}>Comment</label>
                    <textarea id={"c-comment"} className={"form-control form-control-lg"} rows={3} placeholder={"Type your comment here..."} required></textarea>
                    <span className={"invalid-tooltip"}>Please, enter your comment.</span>
                  </div>
                  <div className={"col-12"}>
                    <div className={"form-check"}>
                      <input id={"c-save"} type={"checkbox"} className={"form-check-input"} />
                      <label htmlFor={"c-save"} className={"form-check-label"}>Save my name and email in this browser for the next time I comment.</label>
                    </div>
                  </div>
                  <div className={"col-12"}>
                    <button type={"submit"} className={"btn btn-lg btn-primary w-sm-auto w-100 mt-2"}>Post comment</button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Subscription form + Sharing */}
          <div className={"col-lg-3 position-relative"}>
            <div className={"sticky-top ms-xl-5 ms-lg-4 ps-xxl-4"} style={{ "top": "70px !important" }}>
              <div className={"row gy-lg-5 gy-4 justify-content-center text-lg-start text-center"}>

                {/* Subscription form */}
                <div className={"col-lg-12 col-sm-7 col-11"}>
                  <h6 className={"fs-lg"}>Enjoy this post? Join our newsletter</h6>
                  <form className={"needs-validation"} noValidate>
                    <div className={"input-group mb-3"}>
                      <i className={"bx bx-envelope position-absolute start-0 top-50 translate-middle-y zindex-5 ms-3 text-muted d-lg-inline-block d-none"}></i>
                      <input type={"email"} placeholder={"Your Email"} className={"form-control ps-lg-5 rounded text-lg-start text-center"} required />
                    </div>
                    <button type={"submit"} className={"btn btn-primary w-100"}>Subscribe</button>
                  </form>
                </div>

                {/* Sharing */}
                <div className={"col-lg-12 col-sm-7 col-11"}>
                  <h6 className={"fs-lg"}>Don't forget to share it</h6>
                  <div className={"mb-4 pb-lg-3"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin me-2 mb-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook me-2 mb-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter me-2 mb-2"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram me-2 mb-2"} aria-label={"Instagram"}>
                      <i className={"bx bxl-instagram"}></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Related podcasts (Slider below xl breakpoint) */}
      <section className={"container mb-5 pt-md-4"}>
        <div className={"d-flex flex-sm-row flex-column align-items-center justify-content-between mb-4 pb-1 pb-md-3"}>
          <h2 className={"h1 mb-sm-0"}>Related Podcasts</h2>
          <a href={"blog-grid-with-sidebar.html"} className={"btn btn-lg btn-outline-primary ms-4"}>
            All podcasts
            <i className={"bx bx-right-arrow-alt ms-1 me-n1 lh-1 lead"}></i>
          </a>
        </div>

        {/* Carousel */}
        <div className={"swiper"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 24,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 2\n            },\n            \"768\": {\n              \"slidesPerView\": 3\n            },\n            \"1000\": {\n              \"slidesPerView\": 3\n            },\n            \"1200\": {\n              \"slidesPerView\": 4\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide h-auto pb-3"}>
              <article>
                <div className={"d-block position-relative rounded-3 mb-3"}>
                  <a href={"#"} className={"btn btn-icon btn-light bg-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Listen later"} aria-label={"Listen later"}>
                    <i className={"bx bx-bookmark"}></i>
                  </a>
                  <img src={"/assets/img/avatar/06.jpg"} className={"position-absolute top-0 start-0 rounded-circle zindex-2 mt-3 ms-3"} width={48} alt={"Avatar"} />
                  <span className={"badge bg-dark position-absolute bottom-0 end-0 zindex-2 mb-3 me-3"}>0:25:43</span>
                  <a href={"blog-podcast.html"} className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"} aria-label={"Listen podcast"}></a>
                  <img src={"/assets/img/blog/podcasts/04.jpg"} className={"rounded-3"} alt={"Image"} />
                </div>
                <div className={"d-flex align-items-center mb-2"}>
                  <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Digital</a>
                  <span className={"fs-sm text-muted border-start ps-3 ms-3"}>2 hours ago</span>
                </div>
                <h3 className={"h5"}>
                  <a href={"blog-podcast.html"}>IOS and the Changing landscape of Data Privacy</a>
                </h3>
                <div className={"d-flex align-items-center text-muted"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>4</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>2</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>0</span>
                  </div>
                </div>
                <a href={"blog-podcast.html"} className={"btn btn-link px-0 mt-3"}>
                  <i className={"bx bx-play-circle fs-lg me-2"}></i>
                  Listen now
                </a>
              </article>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto pb-3"}>
              <article>
                <div className={"d-block position-relative rounded-3 mb-3"}>
                  <a href={"#"} className={"btn btn-icon btn-light bg-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Listen later"} aria-label={"Listen later"}>
                    <i className={"bx bx-bookmark"}></i>
                  </a>
                  <img src={"/assets/img/avatar/05.jpg"} className={"position-absolute top-0 start-0 rounded-circle zindex-2 mt-3 ms-3"} width={48} alt={"Avatar"} />
                  <span className={"badge bg-dark position-absolute bottom-0 end-0 zindex-2 mb-3 me-3"}>1:12:05</span>
                  <a href={"blog-podcast.html"} className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"} aria-label={"Listen podcast"}></a>
                  <img src={"/assets/img/blog/podcasts/05.jpg"} className={"rounded-3"} alt={"Image"} />
                </div>
                <div className={"d-flex align-items-center mb-2"}>
                  <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Processes & Tools</a>
                  <span className={"fs-sm text-muted border-start ps-3 ms-3"}>10 hours ago</span>
                </div>
                <h3 className={"h5"}>
                  <a href={"blog-podcast.html"}>Behavioral Science and Digital Marketing</a>
                </h3>
                <div className={"d-flex align-items-center text-muted"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>9</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>5</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>6</span>
                  </div>
                </div>
                <a href={"blog-podcast.html"} className={"btn btn-link px-0 mt-3"}>
                  <i className={"bx bx-play-circle fs-lg me-2"}></i>
                  Listen now
                </a>
              </article>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto pb-3"}>
              <article>
                <div className={"d-block position-relative rounded-3 mb-3"}>
                  <a href={"#"} className={"btn btn-icon btn-light bg-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Listen later"} aria-label={"Listen later"}>
                    <i className={"bx bx-bookmark"}></i>
                  </a>
                  <img src={"/assets/img/avatar/01.jpg"} className={"position-absolute top-0 start-0 rounded-circle zindex-2 mt-3 ms-3"} width={48} alt={"Avatar"} />
                  <span className={"badge bg-dark position-absolute bottom-0 end-0 zindex-2 mb-3 me-3"}>0:32:15</span>
                  <a href={"blog-podcast.html"} className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"} aria-label={"Listen podcast"}></a>
                  <img src={"/assets/img/blog/podcasts/02.jpg"} className={"rounded-3"} alt={"Image"} />
                </div>
                <div className={"d-flex align-items-center mb-2"}>
                  <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Technology</a>
                  <span className={"fs-sm text-muted border-start ps-3 ms-3"}>10 hours ago</span>
                </div>
                <h3 className={"h5"}>
                  <a href={"blog-podcast.html"}>Why You Should Care About Your Competitors</a>
                </h3>
                <div className={"d-flex align-items-center text-muted"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>45</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>12</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>6</span>
                  </div>
                </div>
                <a href={"blog-podcast.html"} className={"btn btn-link px-0 mt-3"}>
                  <i className={"bx bx-play-circle fs-lg me-2"}></i>
                  Listen now
                </a>
              </article>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto pb-3"}>
              <article>
                <div className={"d-block position-relative rounded-3 mb-3"}>
                  <a href={"#"} className={"btn btn-icon btn-light bg-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Listen later"} aria-label={"Listen later"}>
                    <i className={"bx bx-bookmark"}></i>
                  </a>
                  <img src={"/assets/img/avatar/04.jpg"} className={"position-absolute top-0 start-0 rounded-circle zindex-2 mt-3 ms-3"} width={48} alt={"Avatar"} />
                  <span className={"badge bg-dark position-absolute bottom-0 end-0 zindex-2 mb-3 me-3"}>0:48:02</span>
                  <a href={"blog-podcast.html"} className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"} aria-label={"Listen podcast"}></a>
                  <img src={"/assets/img/blog/podcasts/03.jpg"} className={"rounded-3"} alt={"Image"} />
                </div>
                <div className={"d-flex align-items-center mb-2"}>
                  <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Marketing</a>
                  <span className={"fs-sm text-muted border-start ps-3 ms-3"}>1 day ago</span>
                </div>
                <h3 className={"h5"}>
                  <a href={"blog-podcast.html"}>Tips for Marketing Managers: How to Maximise Leads</a>
                </h3>
                <div className={"d-flex align-items-center text-muted"}>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-like fs-lg me-1"}></i>
                    <span className={"fs-sm"}>10</span>
                  </div>
                  <div className={"d-flex align-items-center me-3"}>
                    <i className={"bx bx-comment fs-lg me-1"}></i>
                    <span className={"fs-sm"}>4</span>
                  </div>
                  <div className={"d-flex align-items-center"}>
                    <i className={"bx bx-share-alt fs-lg me-1"}></i>
                    <span className={"fs-sm"}>6</span>
                  </div>
                </div>
                <a href={"blog-podcast.html"} className={"btn btn-link px-0 mt-3"}>
                  <i className={"bx bx-play-circle fs-lg me-2"}></i>
                  Listen now
                </a>
              </article>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark border-top border-light pt-5 pb-4 pb-lg-5"} data-bs-theme={"dark"}>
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
