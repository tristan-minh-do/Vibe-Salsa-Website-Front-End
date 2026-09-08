import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-mobile-app-showcase-v2.html. Original HTML was not modified. */
export default function LandingMobileAppShowcaseV2Page(): JSX.Element {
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


      {/* Hero */}
      <section className={"container py-5 mt-5 mt-md-4 mb-md-3 mb-lg-4 mb-xl-5"}>
        <div className={"row align-items-center align-items-lg-stretch mb-2 mb-sm-3"}>

          {/* Parallax gfx */}
          <div className={"col-xl-7 col-md-6 d-flex justify-content-center justify-content-md-end overflow-hidden order-md-2 mt-n5 mt-sm-n4 mt-md-0"}>
            <div className={"position-relative mt-5"} style={{ "maxWidth": "660px" }}>
              <div className={"bg-gradient-primary position-absolute start-0 bottom-0 w-100 rounded-3 opacity-15"} style={{ "height": "95%" }}></div>
              <div className={"parallax zindex-2"}>
                <div className={"parallax-layer zindex-2 mb-n3"} data-depth={"0.1"}>
                  <img src={"/assets/img/landing/app-showcase-2/hero/layer01.png"} alt={"Device"} />
                </div>
                <div className={"parallax-layer"} data-depth={"-0.22"}>
                  <img src={"/assets/img/landing/app-showcase-2/hero/layer02.png"} alt={"Bubble"} />
                </div>
                <div className={"parallax-layer"} data-depth={"0.3"}>
                  <img src={"/assets/img/landing/app-showcase-2/hero/layer03.png"} alt={"Bubble"} />
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className={"col-xl-5 col-md-6 d-flex flex-column order-md-1"}>
            <div className={"text-center text-md-start pt-4 pt-sm-5 pt-xl-0 mt-2 mt-sm-0 mt-lg-auto"}>
              <h1 className={"display-3 mb-4"}>Buy Trade and Store in One App</h1>
              <p className={"fs-lg mb-0 d-md-none d-xl-block"}>Odio venenatis a, non egestas ut ultrices ultrices quis orci ipsum eu tellus tempor sed amet mauris pellentesque ut vitae.</p>
              <div className={"d-flex flex-column flex-sm-row justify-content-center justify-content-md-start pt-2 mt-4 mt-md-5"}>
                <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 me-sm-3 me-lg-4 mb-3"}>
                  <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
                  <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
                </a>
                <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 mb-3"}>
                  <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
                  <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
                </a>
              </div>
            </div>
            <div className={"d-sm-flex d-md-none d-lg-flex justify-content-center justify-content-md-start mt-auto pt-3 pt-md-0"}>
              <div className={"d-flex align-items-center w-100 pe-xxl-2 mb-2 mb-md-0"}>
                <div className={"h1 mb-0"}>23k+</div>
                <div className={"ps-2 ms-1"}>downloads of the application</div>
              </div>
              <div className={"vr d-none d-sm-block text-border my-2 mx-4"}></div>
              <div className={"d-flex align-items-center w-100 ps-xxl-2"}>
                <div className={"h1 mb-0"}>13b+</div>
                <div className={"ps-2 ms-1"}>trading volume per every day</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Stats */}
      <section className={"bg-dark position-relative pt-5 pb-4 py-md-5"} data-bs-theme={"dark"}>
        <div className={"position-absolute top-0 start-0 w-100 h-100 bg-secondary"}></div>
        <div className={"container position-relative zindex-3 py-lg-4 pt-md-2 py-xl-5 mb-lg-4"}>

          {/* Title */}
          <div className={"row justify-content-center text-center pb-4 mb-2"}>
            <div className={"col-xl-6 pt-2"}>
              <h2 className={"h1 mb-4"}>Buy crypto at true cost</h2>
              <p className={"text-body fs-lg mb-0"}>Egestas ullamcorper posuere tortor eget netus elementum dui eu cras eros accumsan, ullamcorper tortor gula dui in netus</p>
            </div>
          </div>

          {/* Table */}
          <div className={"d-sm-flex flex-wrap d-lg-table w-100"}>
  
            {/* Row */}
            <div className={"d-lg-table-row w-sm-50 w-lg-100 pe-sm-3 pe-lg-0 mb-3 mb-lg-0"}>
              <div className={"d-lg-table-cell align-middle border-bottom py-3 py-lg-4"}>
                <div className={"d-flex align-items-center"}>
                  <img src={"/assets/img/landing/app-showcase-2/crypto/btc.png"} width={32} alt={"Bitcoin"} />
                  <div className={"ps-3"}>
                    <h3 className={"h4 mb-0"}>Bitcoin<span className={"d-inlin-block opacity-60 ps-2 ms-1"}>BTC</span></h3>
                  </div>
                </div>
              </div>
              <div className={"d-lg-table-cell align-middle h4 border-bottom py-3 py-lg-4 mb-0"}>$38,940.63</div>
              <div className={"d-lg-table-cell align-middle fs-lg text-success border-bottom py-3 py-lg-4"}>+1.70%</div>
              <div className={"d-lg-table-cell align-middle fs-lg text-white border-bottom py-3 py-lg-4"}>$736,124,602,670.97</div>
              <div className={"d-lg-table-cell align-middle border-bottom-lg py-3 py-lg-4"}>
                <img src={"/assets/img/landing/app-showcase-2/crypto/graphs/btc.svg"} width={108} alt={"BTC graph"} />
              </div>
              <div className={"d-lg-table-cell align-middle border-bottom-lg text-lg-end pt-2 pb-3 py-lg-4"}>
                <button type={"button"} className={"btn btn-sm btn-outline-secondary fs-sm w-100 w-lg-auto"}>Trade</button>
              </div>
            </div>
  
            {/* Row */}
            <div className={"d-lg-table-row w-sm-50 w-lg-100 ps-sm-3 ps-lg-0 mb-3 mb-lg-0"}>
              <div className={"d-lg-table-cell align-middle border-bottom py-3 py-lg-4"}>
                <div className={"d-flex align-items-center"}>
                  <img src={"/assets/img/landing/app-showcase-2/crypto/usdt.png"} width={32} alt={"Tether"} />
                  <div className={"ps-3"}>
                    <h3 className={"h4 mb-0"}>Tether<span className={"d-inlin-block opacity-60 ps-2 ms-1"}>USDT</span></h3>
                  </div>
                </div>
              </div>
              <div className={"d-lg-table-cell align-middle h4 border-bottom py-3 py-lg-4 mb-0"}>$15.09</div>
              <div className={"d-lg-table-cell align-middle fs-lg text-danger border-bottom py-3 py-lg-4"}>-0.27%</div>
              <div className={"d-lg-table-cell align-middle fs-lg text-white border-bottom py-3 py-lg-4"}>$14,735,584,883.68</div>
              <div className={"d-lg-table-cell align-middle border-bottom-lg py-3 py-lg-4"}>
                <img src={"/assets/img/landing/app-showcase-2/crypto/graphs/usdt.svg"} width={108} alt={"USDT graph"} />
              </div>
              <div className={"d-lg-table-cell align-middle border-bottom-lg text-lg-end pt-2 pb-3 py-lg-4"}>
                <button type={"button"} className={"btn btn-sm btn-outline-secondary fs-sm w-100 w-lg-auto"}>Trade</button>
              </div>
            </div>
  
            {/* Row */}
            <div className={"d-lg-table-row w-sm-50 w-lg-100 pe-sm-3 pe-lg-0 mb-3 mb-lg-0"}>
              <div className={"d-lg-table-cell align-middle border-bottom py-3 py-lg-4"}>
                <div className={"d-flex align-items-center"}>
                  <img src={"/assets/img/landing/app-showcase-2/crypto/eth.png"} width={32} alt={"Ethereum"} />
                  <div className={"ps-3"}>
                    <h3 className={"h4 mb-0"}>Ethereum<span className={"d-inlin-block opacity-60 ps-2 ms-1"}>ETH</span></h3>
                  </div>
                </div>
              </div>
              <div className={"d-lg-table-cell align-middle h4 border-bottom py-3 py-lg-4 mb-0"}>$2,829.07</div>
              <div className={"d-lg-table-cell align-middle fs-lg text-success border-bottom py-3 py-lg-4"}>+1.27%</div>
              <div className={"d-lg-table-cell align-middle fs-lg text-white border-bottom py-3 py-lg-4"}>$337,863,906,048.53</div>
              <div className={"d-lg-table-cell align-middle border-bottom-lg py-3 py-lg-4"}>
                <img src={"/assets/img/landing/app-showcase-2/crypto/graphs/eth.svg"} width={108} alt={"ETH graph"} />
              </div>
              <div className={"d-lg-table-cell align-middle border-bottom-lg text-lg-end pt-2 pb-3 py-lg-4"}>
                <button type={"button"} className={"btn btn-sm btn-outline-secondary fs-sm w-100 w-lg-auto"}>Trade</button>
              </div>
            </div>
  
            {/* Row */}
            <div className={"d-lg-table-row w-sm-50 w-lg-100 ps-sm-3 ps-lg-0 mb-3 mb-lg-0"}>
              <div className={"d-lg-table-cell align-middle border-bottom py-3 py-lg-4"}>
                <div className={"d-flex align-items-center"}>
                  <img src={"/assets/img/landing/app-showcase-2/crypto/dot.png"} width={32} alt={"Polkadot"} />
                  <div className={"ps-3"}>
                    <h3 className={"h4 mb-0"}>Polkadot<span className={"d-inlin-block opacity-60 ps-2 ms-1"}>DOT</span></h3>
                  </div>
                </div>
              </div>
              <div className={"d-lg-table-cell align-middle h4 border-bottom py-3 py-lg-4 mb-0"}>$13.28</div>
              <div className={"d-lg-table-cell align-middle fs-lg text-danger border-bottom py-3 py-lg-4"}>-1.35%</div>
              <div className={"d-lg-table-cell align-middle fs-lg text-white border-bottom py-3 py-lg-4"}>$26,143,724,006.81</div>
              <div className={"d-lg-table-cell align-middle border-bottom-lg py-3 py-lg-4"}>
                <img src={"/assets/img/landing/app-showcase-2/crypto/graphs/dot.svg"} width={108} alt={"DOT graph"} />
              </div>
              <div className={"d-lg-table-cell align-middle border-bottom-lg text-lg-end pt-2 pb-3 py-lg-4"}>
                <button type={"button"} className={"btn btn-sm btn-outline-secondary fs-sm w-100 w-lg-auto"}>Trade</button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Features */}
      <section className={"container py-5 my-md-3 my-lg-4 my-xl-5"}>
        <div className={"row align-items-center align-items-xl-end py-2 pb-sm-3"}>
          <div className={"col-md-6 mb-5 mb-md-0"}>
            <div style={{ "maxWidth": "570px" }}>
              <h2 className={"h1 pb-3 mb-2 mb-md-3"}>Get possibilities for better trading with Silicon</h2>
              <div className={"row row-cols-1 row-cols-sm-2 gx-lg-5 g-4"}>
                <div className={"col d-md-flex d-xl-block align-items-center pt-1 pt-sm-2 pt-md-0 pt-xl-3"}>
                  <div className={"d-table bg-secondary rounded flex-shrink-0 p-2 mb-3 me-md-3 me-xl-0"}>
                    <img src={"/assets/img/landing/app-showcase-2/features/payments.svg"} width={19} className={"d-block m-1"} alt={"Icon"} />
                  </div>
                  <h3 className={"h5 pb-sm-1 mb-2"}>
                    <span className={"d-md-none d-xl-block"}>Top Up Account Easily</span>
                    <span className={"fs-base text-nav d-none d-md-block d-xl-none"}>Top Up Account Easily</span>
                  </h3>
                  <p className={"fs-sm mb-0 d-md-none d-xl-block"}>Mollis consectetur congue egestas egestas suspendisse blandit proin volutpat mollis egestas in ultrices.</p>
                </div>
                <div className={"col d-md-flex d-xl-block align-items-center pt-1 pt-sm-2 pt-md-0 pt-xl-3"}>
                  <div className={"d-table bg-secondary rounded flex-shrink-0 p-2 mb-3 me-md-3 me-xl-0"}>
                    <img src={"/assets/img/landing/app-showcase-2/features/cashback.svg"} width={19} className={"d-block m-1"} alt={"Icon"} />
                  </div>
                  <h3 className={"h5 pb-sm-1 mb-2"}>
                    <span className={"d-md-none d-xl-block"}>Regular Cashback</span>
                    <span className={"fs-base text-nav d-none d-md-block d-xl-none"}>Regular Cashback</span>
                  </h3>
                  <p className={"fs-sm mb-0 d-md-none d-xl-block"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo lorem ipsum dolor sit amet, consectetur elit.</p>
                </div>
                <div className={"col d-md-flex d-xl-block align-items-center pt-1 pt-sm-2 pt-md-0 pt-xl-3"}>
                  <div className={"d-table bg-secondary rounded flex-shrink-0 p-2 mb-3 me-md-3 me-xl-0"}>
                    <img src={"/assets/img/landing/app-showcase-2/features/statistics.svg"} width={19} className={"d-block m-1"} alt={"Icon"} />
                  </div>
                  <h3 className={"h5 pb-sm-1 mb-2"}>
                    <span className={"d-md-none d-xl-block"}>Cost Statistics</span>
                    <span className={"fs-base text-nav d-none d-md-block d-xl-none"}>Cost Statistics</span>
                  </h3>
                  <p className={"fs-sm mb-0 d-md-none d-xl-block"}>Congue fames odio tincidunt mus. Eleifend in at arcu id sit scelerisque in. Elit quis sem dictum non turpis eget.</p>
                </div>
                <div className={"col d-md-flex d-xl-block align-items-center pt-1 pt-sm-2 pt-md-0 pt-xl-3"}>
                  <div className={"d-table bg-secondary rounded flex-shrink-0 p-2 mb-3 me-md-3 me-xl-0"}>
                    <img src={"/assets/img/landing/app-showcase-2/features/security.svg"} width={19} className={"d-block m-1"} alt={"Icon"} />
                  </div>
                  <h3 className={"h5 pb-sm-1 mb-2"}>
                    <span className={"d-md-none d-xl-block"}>Data Security</span>
                    <span className={"fs-base text-nav d-none d-md-block d-xl-none"}>Data Security</span>
                  </h3>
                  <p className={"fs-sm mb-0 d-md-none d-xl-block"}>Vulputate commodo tincidunt risus ac odio cursus morbi ipsum ut in laoreet fermentum condimentum.</p>
                </div>
              </div>
            </div>
          </div>
          <div className={"col-md-6"}>
            <div className={"rellax position-relative rounded-3 mb-xl-5"} style={{ "boxShadow": "-7px 12px 60px 0 rgba(126,123,160, .12)" }} data-rellax-percentage={"0.5"} data-rellax-speed={"1.3"} data-disable-parallax-down={"xl"}>
              <img src={"/assets/img/landing/app-showcase-2/stats.jpg"} className={"d-block rounded-3"} alt={"Stats screen"} />
            </div>
          </div>
        </div>
      </section>


      {/* How it works (Slider) */}
      <section className={"container"}>
        <div className={"text-center pb-4 mb-3 mx-auto"} style={{ "maxWidth": "530px" }}>
          <h2 className={"h1"}>How Does It Work?</h2>
          <p className={"mb-0"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit volutpat mollis egestas nam luctus facilisis ultrices</p>
        </div>
        <div className={"row align-items-center"}>
          <div className={"col-md-6 pb-4 pb-md-0 mb-2 mb-md-0"}>

            {/* Swiper tabs */}
            <div className={"position-relative px-5"}>
              <div className={"swiper-tabs zindex-2 mx-auto"} style={{ "maxWidth": "384px" }}>
                <div id={"screen-1"} className={"swiper-tab active"}>
                  <img src={"/assets/img/landing/app-showcase-2/screens/01.png"} alt={"App screen"} />
                </div>
                <div id={"screen-2"} className={"swiper-tab"}>
                  <img src={"/assets/img/landing/app-showcase-2/screens/02.png"} alt={"App screen"} />
                </div>
                <div id={"screen-3"} className={"swiper-tab"}>
                  <img src={"/assets/img/landing/app-showcase-2/screens/03.png"} alt={"App screen"} />
                </div>
              </div>
              <div className={"bg-gradient-primary position-absolute start-0 bottom-0 w-100 opacity-15 rounded-3"} style={{ "height": "86.5%" }}></div>
            </div>
          </div>
          <div className={"col-md-6 col-lg-5 offset-lg-1"}>
            <div className={"ps-md-4 ps-lg-0"}>

              {/* Swiper slider */}
              <div className={"swiper text-center text-md-start mt-auto"} data-swiper-options={"{\n                \"spaceBetween\": 30,\n                \"loop\": true,\n                \"tabs\": true,\n                \"navigation\": {\n                  \"prevEl\": \"#prev-screen\",\n                  \"nextEl\": \"#next-screen\"\n                }\n              }"}>
                <div className={"swiper-wrapper"}>
                  <div className={"swiper-slide"} data-swiper-tab={"#screen-1"}>
                    <div className={"fs-xl text-muted mb-3 mb-lg-4"}>step 1</div>
                    <h3 className={"mb-lg-4"}>Create your account</h3>
                    <p>Tellus est ullamcorper diam phasellus. Commodo acine pharetra quam lacinia fames quam nibh in elementum pulvinar consectetur adipiscing. Et viverra maecenas quis cras sed gravida volutpat, cursus enim enim ut nulla netus porta lacus.</p>
                  </div>
                  <div className={"swiper-slide"} data-swiper-tab={"#screen-2"}>
                    <div className={"fs-xl text-muted mb-3 mb-lg-4"}>step 2</div>
                    <h3 className={"mb-lg-4"}>Set up payment details</h3>
                    <p>Ac condimentum a nisl sagittis, interdum. Et viverra maecenas quis cras sed gravida volutpat, cursus enim. Enim ut nulla netus porta lacus diam. Risus massa fames metus lectus diam maecenas dui. Nibh morbi id purus eget tellus diam.</p>
                  </div>
                  <div className={"swiper-slide"} data-swiper-tab={"#screen-3"}>
                    <div className={"fs-xl text-muted mb-3 mb-lg-4"}>step 3</div>
                    <h3 className={"mb-lg-4"}>Start trading</h3>
                    <p>Risus massa fames metus lectus diam maecenas dui. Nibh morbi id purus eget tellus diam, integer blandit. Ac condimentum a nisl sagittis, interdum. Et viverra maecenas quis cras sed gravida volutpat, cursus enim. Enim ut nulla netus porta.</p>
                  </div>
                </div>
              </div>
  
              {/* Slider controls (Prev / next) */}
              <div className={"d-flex justify-content-center justify-content-md-start pt-2 pt-lg-3"}>
                <button type={"button"} id={"prev-screen"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                  <i className={"bx bx-chevron-left"}></i>
                </button>
                <button type={"button"} id={"next-screen"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                  <i className={"bx bx-chevron-right"}></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className={"container py-5 my-1 my-md-4 my-lg-5"}>
        <div className={"row pt-2 py-xl-3"}>
          <div className={"col-lg-3 col-md-4"}>
            <h2 className={"h1 text-center text-md-start mx-auto mx-md-0 pb-3 pb-sm-4 pb-md-0 pt-md-2"} style={{ "maxWidth": "300px" }}>What <br className={"d-none d-md-inline"} />People Say <br className={"d-none d-md-inline"} />About App:</h2>

            {/* Slider controls (Prev / next buttons) */}
            <div className={"d-none d-md-flex justify-content-center justify-content-md-start pb-4 mb-2 pt-2 pt-md-4 mt-md-5"}>
              <button type={"button"} id={"prev-testimonial"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                <i className={"bx bx-chevron-left"}></i>
              </button>
              <button type={"button"} id={"next-testimonial"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                <i className={"bx bx-chevron-right"}></i>
              </button>
            </div>
          </div>
          <div className={"col-lg-9 col-md-8"}>
            <div className={"swiper mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"spaceBetween\": 8,\n              \"loop\": true,\n              \"navigation\": {\n                \"prevEl\": \"#prev-testimonial\",\n                \"nextEl\": \"#next-testimonial\"\n              },\n              \"pagination\": {\n                \"el\": \".swiper-pagination\",\n                \"clickable\": true\n              },    \n              \"breakpoints\": {\n                \"500\": {\n                  \"slidesPerView\": 2\n                },\n                \"1000\": {\n                  \"slidesPerView\": 2\n                },\n                \"1200\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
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
                    <figcaption className={"ps-4 pt-4"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Robert Fox</h6>
                      <span className={"fs-xs text-muted"}>Founder of Lorem Company</span>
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
                    <figcaption className={"ps-4 pt-4"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                      <span className={"fs-xs text-muted"}>CEO of Ipsum Company</span>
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
                    <figcaption className={"ps-4 pt-4"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Jerome Bell</h6>
                      <span className={"fs-xs text-muted"}>Founder of the Agency </span>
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
                    <figcaption className={"ps-4 pt-4"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Albert Flores</h6>
                      <span className={"fs-xs text-muted"}>CEO of Dolor Ltd.</span>
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* Pagination (bullets) */}
              <div className={"swiper-pagination position-relative d-md-none mt-5"}></div>
            </div>
          </div>
        </div>
      </section>


      {/* Download app CTA */}
      <section className={"bg-secondary pt-lg-4 pt-xl-5 overflow-hidden"}>
        <div className={"container pt-5"}>
          <div className={"row pt-2 pt-sm-3 pt-md-4"}>
            <div className={"col-md-6 col-xl-5 col-xxl-4 text-center text-md-start pb-4 pb-sm-5 mb-2 mb-md-3 mb-lg-4 mb-xl-5"}>
              <h2 className={"h1 mb-5"}>Download Our App for Any Devices:</h2>
              <div className={"d-flex d-md-block mt-n2 mt-sm-0"}>
                <div className={"row row-cols-1 row-cols-lg-2 align-items-lg-end me-1 me-md-0 pb-md-4 mb-md-3"}>
                  <div className={"col"}>
                    <h3 className={"fs-base fw-normal opacity-60 mb-2"}>App Store</h3>
                    <div className={"text-nowrap text-warning pb-1 mb-2"}>
                      <i className={"bx bxs-star"}></i>
                      <i className={"bx bxs-star"}></i>
                      <i className={"bx bxs-star"}></i>
                      <i className={"bx bxs-star"}></i>
                      <i className={"bx bxs-star"}></i>
                    </div>
                    <h4 className={"mb-1"}>Editor's Choice</h4>
                    <p className={"mb-0"}>rating 4.7, 187K+ reviews</p>
                  </div>
                  <div className={"col d-xl-flex justify-content-end"}>
                    <a href={"#"} className={"btn btn-dark btn-lg w-xl-100 px-3 py-2 ms-xl-3 mt-3 mt-lg-0"}>
                      <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
                      <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
                    </a>
                  </div>
                </div>
                <div className={"row row-cols-1 row-cols-lg-2 align-items-lg-end"}>
                  <div className={"col"}>
                    <h3 className={"fs-base fw-normal opacity-60 mb-2"}>Google Play</h3>
                    <div className={"text-nowrap text-warning pb-1 mb-2"}>
                      <i className={"bx bxs-star"}></i>
                      <i className={"bx bxs-star"}></i>
                      <i className={"bx bxs-star"}></i>
                      <i className={"bx bxs-star"}></i>
                      <i className={"bx bxs-star"}></i>
                    </div>
                    <h4 className={"mb-1"}>App of the Day</h4>
                    <p className={"mb-0"}>rating 4.8, 30K+ reviews</p>
                  </div>
                  <div className={"col d-xl-flex justify-content-end"}>
                    <a href={"#"} className={"btn btn-dark btn-lg w-xl-100 px-3 py-2 ms-xl-3 mt-3 mt-lg-0"}>
                      <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
                      <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className={"col-md-6 col-xl-7 col-xxl-8"}>
              <img src={"/assets/img/landing/app-showcase-2/devices.png"} width={618} className={"rellax d-block mx-auto"} alt={"Devices"} data-rellax-percentage={"0.5"} data-rellax-speed={"1"} data-disable-parallax-down={"lg"} />
              <div className={"d-none d-xl-block"} style={{ "marginBottom": "-450px" }}></div>
              <div className={"d-none d-lg-block d-xl-none"} style={{ "marginBottom": "-800px" }}></div>
              <div className={"d-none d-sm-block d-lg-none"} style={{ "marginBottom": "-400px" }}></div>
              <div className={"d-sm-none"} style={{ "marginBottom": "-240px" }}></div>
            </div>
          </div>
        </div>
      </section>


      {/* Info links */}
      <section className={"container pt-5 pb-4 pb-sm-5 mb-2 mb-sm-0 mb-lg-3 mb-xl-4 mt-md-2 mt-lg-4 mt-xl-5"}>
        <div className={"row row-cols-1 row-cols-sm-3 pt-sm-3 py-2"}>
          <div className={"col d-flex d-sm-block d-lg-flex align-items-start mb-3 mb-sm-0"}>
            <div className={"d-table bg-primary shadow-primary rounded flex-shrink-0 p-2 mb-3"}>
              <img src={"/assets/img/landing/app-showcase-2/icons/chat.svg"} width={24} className={"d-block m-1"} alt={"Icon"} />
            </div>
            <div className={"ps-4 ps-sm-0 ps-lg-4 ms-lg-2 me-xl-2 pe-xl-5"}>
              <h3 className={"h4 mb-2 mb-md-3"}>24/7 Chat Help</h3>
              <p className={"mb-1 mb-md-2"}>Chat support with our customer service specialists.</p>
              <a href={"#"} className={"btn btn-link px-0"}>
                Talk to us
                <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
              </a>
            </div>
          </div>
          <div className={"col d-flex d-sm-block d-lg-flex align-items-start mb-3 mb-sm-0"}>
            <div className={"d-table bg-primary shadow-primary rounded flex-shrink-0 p-2 mb-3"}>
              <img src={"/assets/img/landing/app-showcase-2/icons/faq.svg"} width={24} className={"d-block m-1"} alt={"Icon"} />
            </div>
            <div className={"ps-4 ps-sm-0 ps-lg-4 ms-lg-2 pe-xl-5"}>
              <h3 className={"h4 mb-2 mb-md-3"}>FAQ</h3>
              <p className={"mb-1 mb-md-2"}>Find answers. Learn more about the features and services.</p>
              <a href={"#"} className={"btn btn-link px-0"}>
                Learn more
                <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
              </a>
            </div>
          </div>
          <div className={"col d-flex d-sm-block d-lg-flex align-items-start"}>
            <div className={"d-table bg-primary shadow-primary rounded flex-shrink-0 p-2 mb-3"}>
              <img src={"/assets/img/landing/app-showcase-2/icons/email.svg"} width={24} className={"d-block m-1"} alt={"Icon"} />
            </div>
            <div className={"ps-4 ps-sm-0 ps-lg-4 ms-lg-2 pe-xl-5"}>
              <h3 className={"h4 mb-2 mb-md-3"}>Email</h3>
              <p className={"mb-1 mb-md-2"}>Please feel free to drop any questions to our email.</p>
              <a href={"#"} className={"btn btn-link px-0"}>
                Drop us a line
                <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* Divider */}
      <div className={"container mb-md-2 mb-lg-4"}><hr /></div>
    </main>


    {/* Footer */}
    <footer className={"footer pt-5 pb-4 pb-lg-5"}>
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
          <span className={"opacity-80"}>© All rights reserved. Made by </span>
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
