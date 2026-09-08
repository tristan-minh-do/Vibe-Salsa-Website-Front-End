import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-mobile-app-showcase-v3.html. Original HTML was not modified. */
export default function LandingMobileAppShowcaseV3Page(): JSX.Element {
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


      {/* Common gradient background for 4 sections below */}
      <div className={"position-relative"}>
        <div className={"position-absolute top-0 start-0 w-100 h-100 d-dark-mode-none"} style={{ "background": "linear-gradient(141deg, rgba(255, 255, 255, .01) 17.3%, #F3F6FF 78.21%)" }}></div>
        <div className={"position-absolute top-0 start-0 w-100 h-100 d-none d-dark-mode-block"} style={{ "background": "linear-gradient(141deg, rgba(11, 15, 25, .01) 17.3%, rgba(255, 255, 255, .04) 78.21%)" }}></div>

        {/* Hero */}
        <section className={"position-relative overflow-hidden zindex-2 pt-4 pt-md-5"}>
          <div className={"container"}>
            <div className={"row justify-content-center align-items-center"}>
    
              {/* Parallax gfx */}
              <div className={"col-xl-6 col-lg-7 col-md-6 col-sm-8 col-10 offset-xl-1 order-md-2"}>
                <div className={"parallax mx-auto"} style={{ "maxWidth": "556px" }}>
                  <div className={"parallax-layer"} data-depth={"0.1"}>
                    <img src={"/assets/img/landing/app-showcase-3/hero/layer01.png"} alt={"Bubble"} />
                  </div>
                  <div className={"parallax-layer"} data-depth={"-0.2"}>
                    <img src={"/assets/img/landing/app-showcase-3/hero/layer02.png"} alt={"Bubble"} />
                  </div>
                  <div className={"parallax-layer"} data-depth={"-0.3"}>
                    <img src={"/assets/img/landing/app-showcase-3/hero/layer03.png"} alt={"Bubble"} />
                  </div>
                  <div className={"parallax-layer"} data-depth={"0.4"}>
                    <img src={"/assets/img/landing/app-showcase-3/hero/layer04.png"} alt={"Bubble"} />
                  </div>
                  <div className={"parallax-layer"} data-depth={"-0.1"}>
                    <img src={"/assets/img/landing/app-showcase-3/hero/layer05.png"} alt={"Screen"} />
                  </div>
                  <div className={"parallax-layer"} data-depth={"0.2"}>
                    <img src={"/assets/img/landing/app-showcase-3/hero/layer06.png"} alt={"Screen"} />
                  </div>
                </div>
              </div>
    
              {/* Text */}
              <div className={"col-lg-5 col-md-6 text-center text-md-start order-md-1"}>
                <h1 className={"display-5 mb-lg-4"}>Manage your money in one application</h1>
                <p className={"fs-xl pb-3 pb-lg-0 mb-4 mb-lg-5"}>We offer you a new generation of the mobile banking. Save, spend, and manage your money on the go.</p>
                <div className={"d-flex flex-column flex-sm-row justify-content-center justify-content-md-start"}>
                  <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 me-sm-3 me-lg-4 mb-3"}>
                    <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
                    <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
                  </a>
                  <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 mb-sm-3"}>
                    <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
                    <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
  
  
        {/* Integrations (carousel on screens < 1100px) */}
        <section className={"position-relative container zindex-2 py-5 mt-lg-3 mb-md-2"}>
          <h2 className={"h4 text-center mb-2 mb-sm-3"}>Fully integrated with</h2>
          <div className={"swiper"} data-swiper-options={"{\n            \"slidesPerView\": 2,\n            \"spaceBetween\": 12,\n            \"pagination\": {\n              \"el\": \".swiper-pagination\",\n              \"clickable\": true\n            },\n            \"breakpoints\": {\n              \"500\": {\n                \"slidesPerView\": 3,\n                \"spaceBetween\": 16\n              },\n              \"650\": {\n                \"slidesPerView\": 4,\n                \"spaceBetween\": 20\n              },\n              \"900\": {\n                \"slidesPerView\": 5,\n                \"spaceBetween\": 20\n              },\n              \"1100\": {\n                \"slidesPerView\": 6,\n                \"spaceBetween\": 24\n              }\n            }\n          }"}>
            <div className={"swiper-wrapper"}>
  
              {/* Item */}
              <div className={"swiper-slide"}>
                <a href={"#"} className={"swap-image"}>
                  <img src={"/assets/img/landing/app-showcase-3/integrations/envato-gray.svg"} className={"swap-from"} width={196} alt={"Envato"} />
                  <div className={"swap-to"}>
                    <img src={"/assets/img/landing/app-showcase-3/integrations/envato-color-light.svg"} className={"light-mode-img"} width={196} alt={"Envato"} />
                    <img src={"/assets/img/landing/app-showcase-3/integrations/envato-color-dark.svg"} className={"dark-mode-img"} width={196} alt={"Envato"} />
                  </div>
                </a>
              </div>
  
              {/* Item */}
              <div className={"swiper-slide"}>
                <a href={"#"} className={"swap-image"}>
                  <img src={"/assets/img/landing/app-showcase-3/integrations/laravel-gray.svg"} className={"swap-from"} width={196} alt={"Laravel"} />
                  <img src={"/assets/img/landing/app-showcase-3/integrations/laravel-color.svg"} className={"swap-to"} width={196} alt={"Laravel"} />
                </a>
              </div>
  
              {/* Item */}
              <div className={"swiper-slide"}>
                <a href={"#"} className={"swap-image"}>
                  <img src={"/assets/img/landing/app-showcase-3/integrations/magento-gray.svg"} className={"swap-from"} width={196} alt={"Magento"} />
                  <div className={"swap-to"}>
                    <img src={"/assets/img/landing/app-showcase-3/integrations/magento-color-light.svg"} className={"light-mode-img"} width={196} alt={"Magento"} />
                    <img src={"/assets/img/landing/app-showcase-3/integrations/magento-color-dark.svg"} className={"dark-mode-img"} width={196} alt={"Magento"} />
                  </div>
                </a>
              </div>
  
              {/* Item */}
              <div className={"swiper-slide"}>
                <a href={"#"} className={"swap-image"}>
                  <img src={"/assets/img/landing/app-showcase-3/integrations/pingdom-gray.svg"} className={"swap-from"} width={196} alt={"Pingdom"} />
                  <div className={"swap-to"}>
                    <img src={"/assets/img/landing/app-showcase-3/integrations/pingdom-color-light.svg"} className={"light-mode-img"} width={196} alt={"Pingdom"} />
                    <img src={"/assets/img/landing/app-showcase-3/integrations/pingdom-color-dark.svg"} className={"dark-mode-img"} width={196} alt={"Pingdom"} />
                  </div>
                </a>
              </div>
  
              {/* Item */}
              <div className={"swiper-slide"}>
                <a href={"#"} className={"swap-image"}>
                  <img src={"/assets/img/landing/app-showcase-3/integrations/angular-gray.svg"} className={"swap-from"} width={196} alt={"Angular"} />
                  <div className={"swap-to"}>
                    <img src={"/assets/img/landing/app-showcase-3/integrations/angular-color-light.svg"} className={"light-mode-img"} width={196} alt={"Angular"} />
                    <img src={"/assets/img/landing/app-showcase-3/integrations/angular-color-dark.svg"} className={"dark-mode-img"} width={196} alt={"Angular"} />
                  </div>
                </a>
              </div>
  
              {/* Item */}
              <div className={"swiper-slide"}>
                <a href={"#"} className={"swap-image"}>
                  <img src={"/assets/img/landing/app-showcase-3/integrations/woocommerce-gray.svg"} className={"swap-from"} width={196} alt={"WooCommerce"} />
                  <div className={"swap-to"}>
                    <img src={"/assets/img/landing/app-showcase-3/integrations/woocommerce-color-light.svg"} className={"light-mode-img"} width={196} alt={"WooCommerce"} />
                    <img src={"/assets/img/landing/app-showcase-3/integrations/woocommerce-color-dark.svg"} className={"dark-mode-img"} width={196} alt={"WooCommerce"} />
                  </div>
                </a>
              </div>
            </div>
  
            {/* Pagination (bullets) */}
            <div className={"swiper-pagination position-relative pt-2 mt-4"}></div>
          </div>
        </section>
  
  
        {/* Features */}
        <section className={"position-relative zindex-2 px-3 mt-n2 mt-sm-0"}>
          <div className={"card border-0 rounded-3 shadow py-5 px-3 px-lg-0 mx-auto"} style={{ "maxWidth": "1560px" }}>
            <div className={"container py-lg-4 py-xl-5"}>
              <div className={"row pt-md-3 pb-md-2"}>
                <div className={"col-lg-5 d-flex flex-column text-center text-lg-start mb-3 mb-sm-4 mb-lg-0"}>
                  <h2 className={"h1"}>New generation mobile bank. An easy way to
                    <span className={"text-primary"}>manage your finances</span> directly from your smartphone*.</h2>
                  <p className={"fs-lg mt-auto"}>*Serviced by <span className={"fw-semibold"}>Universal Bank</span></p>
                </div>
                <div className={"col-lg-7 col-xl-6 offset-xl-1"}>
                  <div className={"row g-4 g-xl-5"}>
                    <div className={"col-sm-6"}>
                      <div className={"text-center text-sm-start pe-md-2"}>
                        <img src={"/assets/img/landing/app-showcase-3/features/payment.svg"} style={{ "filter": "drop-shadow(0px 0.8645132780075073px 4.602016925811768px rgba(99, 102, 241, 0.02)) drop-shadow(0px 2.9037201404571533px 10.33138370513916px rgba(99, 102, 241, 0.05)) drop-shadow(0px 13px 27px rgba(99, 102, 241, 0.17))" }} alt={"Payment icon"} />
                        <h3 className={"h4 mt-4 mb-2"}>Easy payments</h3>
                        <p className={"mb-2"}>Users can easily make payments through the mobile app using various payment methods.</p>
                      </div>
                    </div>
                    <div className={"col-sm-6"}>
                      <div className={"text-center text-sm-start pe-md-2"}>
                        <img src={"/assets/img/landing/app-showcase-3/features/security.svg"} style={{ "filter": "drop-shadow(0px 0.8645132780075073px 4.602016925811768px rgba(99, 102, 241, 0.02)) drop-shadow(0px 2.9037201404571533px 10.33138370513916px rgba(99, 102, 241, 0.05)) drop-shadow(0px 13px 27px rgba(99, 102, 241, 0.17))" }} alt={"Security icon"} />
                        <h3 className={"h4 mt-4 mb-2"}>Data security</h3>
                        <p className={"mb-2"}>The app employs various security measures to protect user data from unauthorized access or theft.</p>
                      </div>
                    </div>
                    <div className={"col-sm-6"}>
                      <div className={"text-center text-sm-start pe-md-2"}>
                        <img src={"/assets/img/landing/app-showcase-3/features/statistics.svg"} style={{ "filter": "drop-shadow(0px 0.8645132780075073px 4.602016925811768px rgba(99, 102, 241, 0.02)) drop-shadow(0px 2.9037201404571533px 10.33138370513916px rgba(99, 102, 241, 0.05)) drop-shadow(0px 13px 27px rgba(99, 102, 241, 0.17))" }} alt={"Statistics icon"} />
                        <h3 className={"h4 mt-4 mb-2"}>Cost statistics</h3>
                        <p className={"mb-2"}>Users can track their spending and view detailed cost statistics, such as expenses by category, time period...</p>
                      </div>
                    </div>
                    <div className={"col-sm-6"}>
                      <div className={"text-center text-sm-start pe-md-2"}>
                        <img src={"/assets/img/landing/app-showcase-3/features/support.svg"} style={{ "filter": "drop-shadow(0px 0.8645132780075073px 4.602016925811768px rgba(99, 102, 241, 0.02)) drop-shadow(0px 2.9037201404571533px 10.33138370513916px rgba(99, 102, 241, 0.04)) drop-shadow(0px 13px 27px rgba(99, 102, 241, 0.17))" }} alt={"Statistics icon"} />
                        <h3 className={"h4 mt-4 mb-2"}>Support 24/7</h3>
                        <p className={"mb-2"}>Users can get help or support from the app's customer service team at any time of day or night.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* How it works (Slider) */}
        <section className={"position-relative zindex-2 py-lg-4 py-xl-5"}>
          <div className={"container pb-2 pt-sm-2 py-md-3"}>
            <div className={"row align-items-center justify-content-center py-5 my-sm-2 my-xxl-3"}>
              <div className={"col-10 col-sm-9 col-md-6 pb-4 pb-md-0 mb-2 mb-md-0"}>
  
                {/* Swiper tabs */}
                <div className={"swiper-tabs zindex-2 mx-auto"}>
                  <div id={"screen-1"} className={"swiper-tab rounded-3 px-4 px-sm-5 px-md-0 active"} style={{ "background": "linear-gradient(135deg, #96FBC4 0%, #DBF799 100%)" }}>
                    <span className={"position-absolute start-0 translate-middle-x zindex-1 rounded-circle"} style={{ "bottom": "26.6%", "width": "25px", "height": "25px", "background": "linear-gradient(90deg, #96FBC4 0%, #F9F586 100%)" }}></span>
                    <span className={"position-absolute top-50 translate-middle-y zindex-1 rounded-circle"} style={{ "left": "-18.5%", "width": "14px", "height": "14px", "background": "linear-gradient(90deg, #96FBC4 0%, #F9F586 100%)" }}></span>
                    <span className={"position-absolute zindex-1 rounded-circle"} style={{ "top": "10%", "right": "-10%", "width": "11px", "height": "11px", "background": "linear-gradient(90deg, #96FBC4 0%, #F9F586 100%)" }}></span>
                    <img src={"/assets/img/landing/app-showcase-3/steps/01.png"} className={"d-block mx-auto"} width={500} alt={"App screen"} />
                  </div>
                  <div id={"screen-2"} className={"swiper-tab rounded-3 px-4 px-sm-5 px-md-0"} style={{ "background": "linear-gradient(124deg, #F6D365 2.46%, #FDA085 101.25%)" }}>
                    <span className={"position-absolute start-0 translate-middle-x zindex-1 rounded-circle"} style={{ "bottom": "38.8%", "width": "25px", "height": "25px", "background": "linear-gradient(124deg, #F6D365 2.46%, #FDA085 101.25%)" }}></span>
                    <span className={"position-absolute zindex-1 rounded-circle"} style={{ "bottom": "22.5%", "left": "-14%", "width": "14px", "height": "14px", "background": "linear-gradient(124deg, #F6D365 2.46%, #FDA085 101.25%)" }}></span>
                    <span className={"position-absolute zindex-1 rounded-circle"} style={{ "top": "14%", "right": "-9%", "width": "11px", "height": "11px", "background": "linear-gradient(124deg, #F6D365 2.46%, #FDA085 101.25%)" }}></span>
                    <img src={"/assets/img/landing/app-showcase-3/steps/02.png"} className={"d-block mx-auto"} width={500} alt={"App screen"} />
                  </div>
                  <div id={"screen-3"} className={"swiper-tab rounded-3 bg-gradient-primary px-4 px-sm-5 px-md-0"}>
                    <span className={"position-absolute start-0 translate-middle-x zindex-1 rounded-circle bg-gradient-primary"} style={{ "bottom": "28%", "width": "25px", "height": "25px" }}></span>
                    <span className={"position-absolute top-50 translate-middle-y zindex-1 rounded-circle bg-gradient-primary mt-4"} style={{ "left": "-16%", "width": "14px", "height": "14px" }}></span>
                    <span className={"position-absolute zindex-1 rounded-circle bg-gradient-primary"} style={{ "top": "8.5%", "right": "-8.5%", "width": "11px", "height": "11px" }}></span>
                    <img src={"/assets/img/landing/app-showcase-3/steps/03.png"} className={"d-block mx-auto"} width={500} alt={"App screen"} />
                  </div>
                </div>
              </div>
              <div className={"col-md-6 col-lg-5 offset-lg-1"}>
                <div className={"ps-md-4 ps-lg-0"}>
  
                  {/* Swiper slider */}
                  <div className={"swiper text-center text-md-start mt-auto"} data-swiper-options={"{\n                    \"spaceBetween\": 30,\n                    \"loop\": true,\n                    \"tabs\": true,\n                    \"pagination\": {\n                      \"el\": \"#stepsPagination\",\n                      \"type\": \"fraction\"\n                    },\n                    \"navigation\": {\n                      \"prevEl\": \"#prev-screen\",\n                      \"nextEl\": \"#next-screen\"\n                    }\n                  }"}>
                    <div className={"swiper-wrapper"}>
                      <div className={"swiper-slide"} data-swiper-tab={"#screen-1"}>
                        <div className={"h5 text-primary pb-1 mb-2"}>Step 1</div>
                        <h2 className={"h1 pb-1"}>Create account</h2>
                        <ul className={"list-unstyled d-table mx-auto mx-md-0"}>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Enter your email and create a password
                          </li>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Check your inbox to find the confirmation email
                          </li>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Follow the steps described in the email
                          </li>
                        </ul>
                      </div>
                      <div className={"swiper-slide"} data-swiper-tab={"#screen-2"}>
                        <div className={"h5 text-primary pb-1 mb-2"}>Step 2</div>
                        <h2 className={"h1 pb-1"}>Connect account</h2>
                        <ul className={"list-unstyled d-table mx-auto mx-md-0"}>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Authorize in the application
                          </li>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Fill application forms
                          </li>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Take a photo of your passport and TIN
                          </li>
                        </ul>
                      </div>
                      <div className={"swiper-slide"} data-swiper-tab={"#screen-3"}>
                        <div className={"h5 text-primary pb-1 mb-2"}>Step 3</div>
                        <h2 className={"h1 pb-1"}>Get the card</h2>
                        <ul className={"list-unstyled d-table mx-auto mx-md-0"}>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Specify the desired method of obtaining a card
                          </li>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Receive the card within 1-2 business days 
                          </li>
                          <li className={"d-flex fs-lg text-start pb-1 mb-2"}>
                            <i className={"bx bx-check text-primary lead pe-1 me-1"} style={{ "marginTop": ".125rem" }}></i>
                            Start managing your finances
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
      
                  {/* Slider controls (Prev / next) + pagination */}
                  <div className={"d-flex justify-content-center justify-content-md-start pt-2 pt-lg-3"}>
                    <button type={"button"} id={"prev-screen"} className={"btn btn-prev btn-icon btn-sm"} aria-label={"Previous"}>
                      <i className={"bx bx-chevron-left"}></i>
                    </button>
                    <div id={"stepsPagination"} className={"swiper-pagination position-relative bottom-0 fs-sm lh-1 fw-medium mx-3"} style={{ "width": "1.5rem" }}></div>
                    <button type={"button"} id={"next-screen"} className={"btn btn-next btn-icon btn-sm"} aria-label={"Next"}>
                      <i className={"bx bx-chevron-right"}></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>


      {/* Video section */}
      <section className={"bg-dark pt-4 pt-sm-5 overflow-hidden"} data-bs-theme={"dark"}>
        <div className={"container pt-xl-4 pt-xxl-5"} style={{ "marginBottom": "-1.75rem" }}>
          <div className={"row py-4 pb-sm-5 mb-3 mb-sm-0 mb-lg-4"}>
            <div className={"col-md-6 mb-xl-2"}>
              <h2 className={"h1 mb-md-0"} style={{ "maxWidth": "560px" }}>The main advantage of our app is the combination of <span className={"text-warning"}>simplicity</span> and <span className={"text-warning"}>functionality</span></h2>
            </div>
            <div className={"col-md-6 mb-xl-2"}>
              <p className={"text-body fs-xl mt-2 mb-0"}>Unlike other financial management tools that can be overwhelming with complicated features and confusing interfaces, our app provides a streamlined approach that is easy to use and understand. But simplicity should ever compromise functionality.</p>
            </div>
          </div>
          <div className={"position-relative bg-white bg-opacity-10 p-2 p-sm-3"} style={{ "borderRadius": "20px" }}>
            <div className={"position-relative rounded-4 overflow-hidden"}>
              <div className={"position-absolute top-50 start-50 translate-middle zindex-2 text-center"}>
                <a href={"https://www.youtube.com/watch?v=6AzbQhiX4tg"} className={"btn btn-video btn-icon btn-xl bg-white stretched-link mb-2 mb-sm-4"} data-bs-toggle={"video"} aria-label={"Play video"}>
                  <i className={"bx bx-play"}></i>
                </a>
                <div className={"h6 fs-lg mb-0"}>Watch video</div>
                <div className={"text-body fs-sm text-nowrap"}>See how our app is different</div>
              </div>
              <span className={"position-absolute top-0 start-0 w-100 h-100 zindex-1 opacity-90"} style={{ "background": "radial-gradient(circle, rgba(11,15,25,0) 0%, rgba(8,11,18,1) 70%)" }}></span>
              <img src={"/assets/img/landing/app-showcase-3/video-cover.jpg"} className={"opacity-75"} alt={"Video cover"} />
            </div>
          </div>
        </div>
      </section>


      {/* Benefits */}
      <section className={"bg-secondary pt-5"}>
        <div className={"container pt-2 pt-sm-3 pt-md-4 pt-lg-5"}>
          <div className={"row pt-xl-2 pt-xxl-4 pb-3 pb-sm-4 pb-md-5 mt-2"}>
            <div className={"col-md-6 col-xl-5 col-xxl-4"}>
              <h2 className={"h1"}>We offer <span className={"text-primary"}>beneficial conditions</span> for all categories of users</h2>
            </div>
            <div className={"col-md-6 col-xl-5 offset-xl-2 offset-xxl-3"}>
              <ul className={"list-unstyled"}>
                <li className={"d-flex fs-xl pb-2 mb-1"}>
                  <i className={"bx bx-check-circle text-dark d-flex pe-1 me-2"} style={{ "marginTop": ".375rem" }}></i>
                  Banking transactions are free for you
                </li>
                <li className={"d-flex fs-xl pb-2 mb-1"}>
                  <i className={"bx bx-check-circle text-dark d-flex pe-1 me-2"} style={{ "marginTop": ".375rem" }}></i>
                  No monthly cash commission
                </li>
                <li className={"d-flex fs-xl pb-2 mb-1"}>
                  <i className={"bx bx-check-circle text-dark d-flex pe-1 me-2"} style={{ "marginTop": ".375rem" }}></i>
                  Manage payments and transactions online
                </li>
                <li className={"d-flex fs-xl pb-2 mb-1"}>
                  <i className={"bx bx-check-circle text-dark d-flex pe-1 me-2"} style={{ "marginTop": ".375rem" }}></i>
                  Receive real-time alerts
                </li>
                <li className={"d-flex fs-xl"}>
                  <i className={"bx bx-check-circle text-dark d-flex pe-1 me-2"} style={{ "marginTop": ".375rem" }}></i>
                  Receive payment from international banks
                </li>
              </ul>
            </div>
          </div>


          {/* Business category */}
          <div className={"row align-items-center justify-content-center py-4 py-md-5 my-1 my-sm-3 my-md-0 my-xl-3"}>
            <div className={"col-10 col-sm-9 col-md-6 col-xl-7 d-flex justify-content-md-end order-md-2 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <img src={"/assets/img/landing/app-showcase-3/categories/business.png"} width={642} alt={"Businessman"} />
            </div>
            <div className={"col-md-6 col-xl-5 order-md-1 text-center text-md-start"}>
              <h2 className={"mb-lg-4"}>For business services</h2>
              <p className={"fs-lg pb-4 mb-0"}>Our app simplifies the process of tracking your company's financial health. From cash flow analysis to expense tracking, our app offers a wide range of tools that help you make informed decisions about your business finances. Stay on top of your financial performance.</p>
              <a href={"#"} className={"btn btn-outline-primary mt-1"}>
                Learn more
                <i className={"bx bx-chevron-right fs-lg ms-2 me-n2"}></i>
              </a>
            </div>
          </div>


          {/* Sturtups category */}
          <div className={"row align-items-center justify-content-center py-4 py-md-5 my-1 my-sm-3 my-md-0 my-xl-3"}>
            <div className={"col-10 col-sm-9 col-md-6 col-xl-7 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <div className={"pe-md-4 pe-xl-0"}>
                <img src={"/assets/img/landing/app-showcase-3/categories/startups.png"} width={636} alt={"Startupper"} />
              </div>
            </div>
            <div className={"col-md-6 col-xl-5 text-center text-md-start"}>
              <h2 className={"mb-lg-4"}>Offer for startups</h2>
              <p className={"fs-lg pb-4 mb-0"}>Starting a new business is a challenging venture, and managing your finances can be overwhelming. Our app offers a range of features designed specifically for startups, from budget tracking to financial planning. It helps you make informed decisions, and focus on growing your business.</p>
              <a href={"#"} className={"btn btn-outline-primary mt-1"}>
                Learn more
                <i className={"bx bx-chevron-right fs-lg ms-2 me-n2"}></i>
              </a>
            </div>
          </div>


          {/* Students category */}
          <div className={"row align-items-center justify-content-center py-4 py-md-5 my-1 my-sm-3 my-md-0 my-xl-3"}>
            <div className={"col-10 col-sm-9 col-md-6 col-xl-7 d-flex justify-content-md-end order-md-2 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <img src={"/assets/img/landing/app-showcase-3/categories/students.png"} width={640} alt={"Student"} />
            </div>
            <div className={"col-md-6 col-xl-5 order-md-1 text-center text-md-start"}>
              <h2 className={"mb-lg-4"}>Benefits for students</h2>
              <p className={"fs-lg pb-4 mb-0"}>Managing your finances as a student can be difficult, but our app makes it easy. It offers a variety of features that help you track your expenses, set budgets, and save money. Easily monitor your spending habits and make informed decisions about your finances. Start managing your money like a pro!</p>
              <a href={"#"} className={"btn btn-outline-primary mt-1"}>
                Learn more
                <i className={"bx bx-chevron-right fs-lg ms-2 me-n2"}></i>
              </a>
            </div>
          </div>


          {/* Stats */}
          <div className={"pb-5 pt-2 pt-sm-3 pt-lg-4 pt-xl-5"}>
            <div className={"swiper pb-sm-2 pb-md-4 pb-lg-5 mb-xxl-3 mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"pagination\": {\n                \"el\": \".swiper-pagination\",\n                \"clickable\": true\n              },\n              \"breakpoints\": {\n                \"500\": {\n                  \"slidesPerView\": 2,\n                  \"spaceBetween\": 8\n                },\n                \"650\": {\n                  \"slidesPerView\": 2,\n                  \"spaceBetween\": 8\n                },\n                \"900\": {\n                  \"slidesPerView\": 3,\n                  \"spaceBetween\": 8\n                },\n                \"1100\": {\n                  \"slidesPerView\": 4,\n                  \"spaceBetween\": 8\n                }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>
  
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <div className={"card border-0 shadow h-100 text-center text-sm-start p-3 mx-2"}>
                    <div className={"card-body"}>
                      <img src={"/assets/img/landing/app-showcase-3/features/payment.svg"} style={{ "filter": "drop-shadow(0px 0.8645132780075073px 4.602016925811768px rgba(99, 102, 241, 0.02)) drop-shadow(0px 2.9037201404571533px 10.33138370513916px rgba(99, 102, 241, 0.05)) drop-shadow(0px 13px 27px rgba(99, 102, 241, 0.17))" }} alt={"Payment icon"} />
                      <h3 className={"h1 pt-4 mb-1"}>355 <span className={"h4"}>billions</span></h3>
                      <p className={"fs-lg mb-0"}>Money spent</p>
                    </div>
                  </div>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <div className={"card border-0 shadow h-100 text-center text-sm-start p-3 mx-2"}>
                    <div className={"card-body"}>
                      <img src={"/assets/img/landing/app-showcase-3/features/users.svg"} style={{ "filter": "drop-shadow(0px 0.8645132780075073px 4.602016925811768px rgba(8, 14, 138, 0.02)) drop-shadow(0px 2.9037201404571533px 10.33138370513916px rgba(8, 14, 138, 0.04)) drop-shadow(0px 15px 30px rgba(8, 14, 138, 0.10))" }} alt={"Users icon"} />
                      <h3 className={"h1 pt-4 mb-1"}>3.4 <span className={"h4"}>millions</span></h3>
                      <p className={"fs-lg mb-0"}>Application users</p>
                    </div>
                  </div>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <div className={"card border-0 shadow h-100 text-center text-sm-start p-3 mx-2"}>
                    <div className={"card-body"}>
                      <img src={"/assets/img/landing/app-showcase-3/features/statistics.svg"} style={{ "filter": "drop-shadow(0px 0.8645132780075073px 4.602016925811768px rgba(99, 102, 241, 0.02)) drop-shadow(0px 2.9037201404571533px 10.33138370513916px rgba(99, 102, 241, 0.05)) drop-shadow(0px 13px 27px rgba(99, 102, 241, 0.17))" }} alt={"Statistics icon"} />
                      <h3 className={"h1 pt-4 mb-1"}>1.2 <span className={"h4"}>billions</span></h3>
                      <p className={"fs-lg mb-0"}>Transactions a month</p>
                    </div>
                  </div>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <div className={"card border-0 shadow h-100 text-center text-sm-start p-3 mx-2"}>
                    <div className={"card-body"}>
                      <img src={"/assets/img/landing/app-showcase-3/features/cashback.svg"} style={{ "filter": "drop-shadow(0px 0.8645132780075073px 4.602016925811768px rgba(8, 14, 138, 0.02)) drop-shadow(0px 2.9037201404571533px 10.33138370513916px rgba(8, 14, 138, 0.04)) drop-shadow(0px 14px 28px rgba(8, 14, 138, 0.10))" }} alt={"Cashback icon"} />
                      <h3 className={"h1 pt-4 mb-1"}>1.7 <span className={"h4"}>billions</span></h3>
                      <p className={"fs-lg mb-0"}>Accrued cashback</p>
                    </div>
                  </div>
                </div>
              </div>
  
              {/* Pagination (bullets) */}
              <div className={"swiper-pagination position-relative pt-2 mt-4"}></div>
            </div>
          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className={"bg-dark py-5"} data-bs-theme={"dark"}>
        <div className={"container pt-2 pb-3 py-sm-3 py-md-4 py-lg-5"}>
          <div className={"row align-items-center py-xl-3 my-xxl-3"}>
            <div className={"col-md-4 col-lg-5 text-center text-md-start pb-3 pb-md-0 mb-4 mb-md-0"}>
              <h2 className={"h1 mb-4 mb-md-5"}>What our clients say about <span className={"text-warning"}>their experience</span> with our application</h2>
              <a href={"#"} className={"btn btn-outline-secondary"}>View all reviews</a>
            </div>
            <div className={"col-md-8 col-lg-7 col-xl-6 offset-xl-1 d-flex flex-column align-items-end gap-4"}>

              {/* Testimonial */}
              <div className={"d-flex flex-column flex-sm-row align-items-start align-items-sm-center ps-xl-5 ms-xxl-4"}>
                <div className={"position-relative bg-dark rounded-circle flex-shrink-0 zindex-1 p-2 ms-4 ms-sm-0 mb-n5 mb-sm-0 me-sm-n5"}>
                  <img src={"/assets/img/avatar/51.jpg"} className={"rounded-circle"} width={80} alt={"Avatar"} />
                </div>
                <div className={"card border-0 bg-secondary pt-5 pb-1 px-1 ps-sm-5 pe-sm-3 py-sm-3"}>
                  <div className={"card-body"}>
                    <div className={"fs-lg text-nowrap mb-3"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                    </div>
                    <p className={"text-body fs-lg mb-3"}>This app has completely transformed the way I approach my finances. It's packed with useful features and it's helped me stay on top of my finances and reach my financial goals.</p>
                    <h6 className={"fs-lg mb-0"}>Jenny Wilson</h6>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className={"d-flex flex-column flex-sm-row align-items-start align-items-sm-center pe-xl-5 me-xxl-4"}>
                <div className={"position-relative bg-dark rounded-circle flex-shrink-0 zindex-1 p-2 ms-4 ms-sm-0 mb-n5 mb-sm-0 me-sm-n5"}>
                  <img src={"/assets/img/avatar/52.jpg"} className={"rounded-circle"} width={80} alt={"Avatar"} />
                </div>
                <div className={"card border-0 bg-secondary pt-5 pb-1 px-1 ps-sm-5 pe-sm-3 py-sm-3"}>
                  <div className={"card-body"}>
                    <div className={"fs-lg text-nowrap mb-3"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                    </div>
                    <p className={"text-body fs-lg mb-3"}>I absolutely love using this app! It's user-friendly interface makes it incredibly easy to track my spending and budget accordingly. I highly recommend it to anyone looking to improve their financial management skills.</p>
                    <h6 className={"fs-lg mb-0"}>Wade Warren</h6>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className={"d-flex flex-column flex-sm-row align-items-start align-items-sm-center ps-xl-5 ms-xxl-4"}>
                <div className={"position-relative bg-dark rounded-circle flex-shrink-0 zindex-1 p-2 ms-4 ms-sm-0 mb-n5 mb-sm-0 me-sm-n5"}>
                  <img src={"/assets/img/avatar/53.jpg"} className={"rounded-circle"} width={80} alt={"Avatar"} />
                </div>
                <div className={"card border-0 bg-secondary pt-5 pb-1 px-1 ps-sm-5 pe-sm-3 py-sm-3"}>
                  <div className={"card-body"}>
                    <div className={"fs-lg text-nowrap mb-3"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                    </div>
                    <p className={"text-body fs-lg mb-3"}>I've tried many different apps, but this one stands out as the best. Its intuitive interface, helpful tools, and insightful reports have made it an essential tool for managing my money.</p>
                    <h6 className={"fs-lg mb-0"}>Ralph Edwards</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Wrapper that contains extra background layer for dark mode */}
      <section className={"position-relative"}>
        <div className={"position-absolute top-0 start-0 w-100 h-100 bg-secondary d-none d-dark-mode-block"}></div>


        {/* Awards */}
        <div className={"container position-relative zindex-2 py-5 mt-xl-3 mt-xxl-0"}>
          <div className={"row g-4 py-2 py-sm-3 py-md-4 py-lg-5 mt-xxl-2"}>
            <div className={"col-sm-6 col-md-4 d-flex justify-content-center"}>
              <div className={"d-flex align-items-center"}>
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-left-light.svg"} className={"light-mode-img"} alt={"Palm branch"} />
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-left-dark.svg"} className={"dark-mode-img"} alt={"Palm branch"} />
                <div className={"text-center"}>
                  <div className={"fs-xl opacity-80 mb-1"}>Apple design</div>
                  <h3 className={"h4 text-body text-uppercase mb-1"}>Award winner</h3>
                  <div className={"fs-xl opacity-80"}>2022</div>
                </div>
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-right-light.svg"} className={"light-mode-img"} alt={"Palm branch"} />
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-right-dark.svg"} className={"dark-mode-img"} alt={"Palm branch"} />
              </div>
            </div>
            <div className={"col-sm-6 col-md-4 d-flex justify-content-center"}>
              <div className={"d-flex align-items-center"}>
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-left-light.svg"} className={"light-mode-img"} alt={"Palm branch"} />
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-left-dark.svg"} className={"dark-mode-img"} alt={"Palm branch"} />
                <div className={"text-center"}>
                  <div className={"fs-xl opacity-80 mb-1"}>Google Play</div>
                  <h3 className={"h4 text-body text-uppercase mb-1"}>Editor's choice</h3>
                  <div className={"fs-xl opacity-80"}>2023</div>
                </div>
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-right-light.svg"} className={"light-mode-img"} alt={"Palm branch"} />
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-right-dark.svg"} className={"dark-mode-img"} alt={"Palm branch"} />
              </div>
            </div>
            <div className={"col-sm-6 col-md-4 d-flex justify-content-center"}>
              <div className={"d-flex align-items-center"}>
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-left-light.svg"} className={"light-mode-img"} alt={"Palm branch"} />
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-left-dark.svg"} className={"dark-mode-img"} alt={"Palm branch"} />
                <div className={"text-center"}>
                  <div className={"fs-xl opacity-80 mb-1"}>App Store</div>
                  <h3 className={"h4 text-body text-uppercase mb-1"}>App of the week</h3>
                  <div className={"fs-xl opacity-80"}>2024</div>
                </div>
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-right-light.svg"} className={"light-mode-img"} alt={"Palm branch"} />
                <img src={"/assets/img/landing/app-showcase-3/palm-branch-right-dark.svg"} className={"dark-mode-img"} alt={"Palm branch"} />
              </div>
            </div>
          </div>
        </div>
  
  
        {/* Download app CTA */}
        <section className={"position-relative d-flex align-items-center justify-content-center justify-content-lg-end zindex-2 pb-5 pb-lg-0 mb-md-3 mb-lg-0"}>
          <div className={"text-center text-lg-start pe-xl-5 me-lg-4"}>
            <div className={"px-3"} style={{ "maxWidth": "530px" }}>
              <h2 className={"h1 mb-lg-4"}>Download <span className={"text-primary"}>Silicon</span> app</h2>
              <p className={"fs-lg pb-2 pb-lg-0 mb-4 mb-lg-5"}>Take control of your finances and download our mobile app today! Start tracking your expenses, budgeting wisely, and achieving your financial goals with ease. Don't wait, take the first step towards financial freedom now!</p>
              <div className={"d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start"}>
                <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 me-sm-3 me-lg-4 mb-3"}>
                  <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
                  <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
                </a>
                <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 mb-sm-3"}>
                  <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
                  <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
                </a>
              </div>
            </div>
          </div>
          <div className={"d-none d-lg-block"}>
            <img src={"/assets/img/landing/app-showcase-3/screens.png"} width={900} alt={"Mobile app screens"} />
          </div>
        </section>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark pt-5 pb-4"} data-bs-theme={"dark"}>
      <div className={"container pt-1 pt-md-3 pt-lg-4 pt-xl-5"}>
        <div className={"row"}>
          <div className={"col-lg-5 col-xl-4 mb-4 mb-md-5 mb-lg-0"}>
            <div className={"d-flex align-items-center pb-3 mb-1"}>
              <div className={"navbar-brand text-dark p-0 pe-1 me-0"}>
                <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                Silicon
              </div>
              <hr className={"vr mt-2 mx-3"} style={{ "height": "26px" }} />
              <div className={"text-white fw-semibold ps-1"}>Banking made easy.</div>
            </div>
            <p className={"text-body fs-sm pb-1 pb-md-2 pb-lg-3 mb-3"}>With just a few taps, you can securely manage your finances from the palm of your hand. Download our app today and take control of your finances like never before!</p>
            <div className={"d-flex flex-column flex-sm-row flex-lg-column align-items-sm-center align-items-lg-start justify-content-between"}>
              <div className={"position-relative"}>
                <select className={"form-select form-select-sm"} style={{ "maxWidth": "180px", "paddingLeft": "1.75rem" }}>
                  <option value={""} disabled>Choose country</option>
                  <option value={"Australia"}>Australia</option>
                  <option value={"Belgium"}>Belgium</option>
                  <option value={"Canada"}>Canada</option>
                  <option value={"Denmark"}>Denmark</option>
                  <option value={"USA"} defaultChecked>United States</option>
                </select>
                <i className={"bx bx-map position-absolute top-50 start-0 translate-middle-y text-body ms-2"}></i>
              </div>
              <div className={"d-flex pt-4 pt-sm-0 pt-lg-4 mt-lg-3"}>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook rounded-circle me-3"} aria-label={"Facebook"}>
                  <i className={"bx bxl-facebook"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram rounded-circle me-3"} aria-label={"Instagram"}>
                  <i className={"bx bxl-instagram"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-youtube rounded-circle me-3"} aria-label={"YouTube"}>
                  <i className={"bx bxl-youtube"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-telegram rounded-circle me-3"} aria-label={"Telegram"}>
                  <i className={"bx bxl-telegram"}></i>
                </a>
              </div>
            </div>
          </div>
          <div className={"col-lg-7 offset-xl-1"}>
            <div id={"footer-links"} className={"row"}>
              <div className={"col-md-4"}>
                <h6 className={"fs-lg mb-1 mb-md-3"}>
                  <span className={"d-none d-md-block"}>Tools and features</span>
                  <a href={"#tools"} className={"d-block text-dark dropdown-toggle d-md-none py-2"} data-bs-toggle={"collapse"}>Tools and features</a>
                </h6>
                <div id={"tools"} className={"collapse d-md-block"} data-bs-parent={"#footer-links"}>
                  <ul className={"nav flex-column"}>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Bill payment tracker</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Budgeting goal tracker</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Budget alerts</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Categorize transactions</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Investment tracker</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Loan calculator</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Investment calculator</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"col-md-4"}>
                <h6 className={"fs-lg mb-1 mb-md-3"}>
                  <span className={"d-none d-md-block"}>Resources</span>
                  <a href={"#resources"} className={"d-block text-dark dropdown-toggle d-md-none py-2"} data-bs-toggle={"collapse"}>Resources</a>
                </h6>
                <div id={"resources"} className={"collapse d-md-block"} data-bs-parent={"#footer-links"}>
                  <ul className={"nav flex-column"}>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>About Silicon</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Latest news and insights</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Budgeting tips</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Investing tips</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Financial planning tips</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Careers at Silicon</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"col-md-4"}>
                <h6 className={"fs-lg mb-1 mb-md-3"}>
                  <span className={"d-none d-md-block"}>Help center</span>
                  <a href={"#help"} className={"d-block text-dark dropdown-toggle d-md-none py-2"} data-bs-toggle={"collapse"}>Help center</a>
                </h6>
                <div id={"help"} className={"collapse d-md-block"} data-bs-parent={"#footer-links"}>
                  <ul className={"nav flex-column"}>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Help center</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Community</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Support chat</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>API documentation</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Account & transactions</a>
                    </li>
                    <li className={"nav-item mb-1"}>
                      <a href={"#"} className={"nav-link fs-sm fw-medium px-0 py-1"}>Login and password</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"d-md-flex align-items-center justify-content-between pt-sm-2 pt-md-4 pt-lg-5 pb-2 mt-4"}>
          <ul className={"nav order-md-2 ms-n3 ms-md-0 mb-3 mb-md-0"}>
            <li className={"nav-item"}>
              <a href={"#"} className={"nav-link fs-sm fw-medium"}>Terms and conditions</a>
            </li>
            <li className={"nav-item"}>
              <a href={"#"} className={"nav-link fs-sm fw-medium"}>Privacy policy</a>
            </li>
            <li className={"nav-item"}>
              <a href={"#"} className={"nav-link fs-sm fw-medium"}>Contact</a>
            </li>
          </ul>
          <p className={"nav d-block fs-sm mb-0 order-md-1"}>
            <span className={"text-body"}>© All rights reserved. Made by </span>
            <a className={"nav-link d-inline-block p-0"} href={"https://createx.studio/"} target={"_blank"} rel={"noopener"}>Createx Studio</a>
          </p>
        </div>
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
