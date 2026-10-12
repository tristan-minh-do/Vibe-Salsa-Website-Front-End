import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import { HomeNavbar, DarkFooterV2 } from '../components/index.ts'

/** Converted from src/pages/services-v1.html. Original HTML was not modified. */
export default function PackagesPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


      {/* Page loading spinner */}



      {/* Page wrapper for sticky footer */}
      {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
      <main className={"page-wrapper position-relative zindex-2"}>
        <HomeNavbar type="absolute" />

        <div className={"bg-secondary pt-5"}>

          {/* Breadcrumb */}
          <nav className={"container mt-2 pt-5 pb-4 mb-lg-2"} aria-label={"breadcrumb"}>
            <ol className={"breadcrumb pt-lg-3 mb-0"}>
              <li className={"breadcrumb-item"}>
                <a href={"/"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
              </li>
              <li className={"breadcrumb-item active"} aria-current={"page"}>Packages</li>
            </ol>
          </nav>


          {/* Page title + Services grid */}
          <section className={"container"}>
            <h1 className={"pb-4"}>Classes We Offer</h1>
            <div className={"row row-cols-1 row-cols-md-2"}>

              {/* Item */}
              <div className={"col py-4 my-2 my-sm-3"}>
                <button type="button" className={"card card-hover h-100 border-0 shadow-sm text-decoration-none text-start w-100 align-items-stretch pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 me-xl-2"} data-bs-toggle={"modal"} data-bs-target="#salsaBachataModal">
                  <div className={"card-body pt-3"}>
                    <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                      <img src={"/assets/img/services/icons/cms.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                    </div>
                    <h2 className={"h4 d-inline-flex align-items-center"}>
                      Salsa & Bachata Classes (+ Social)
                      <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                    </h2>
                    <p className={"fs-sm text-body mb-0"}>Nisi, dis sed cursus eget pellentesque mattis. Odio eu proin aliquam a. Semper bibendum tellus non tellus, facilisi dignissim in quam massa. Aliquam, feugiat ut cum tellus, sit. Quis consectetur gravida ac ac lectus cursus egestas.</p>
                  </div>
                </button>
              </div>

              {/* Item */}
              <div className={"col py-4 my-2 my-sm-3"}>
                <button type="button" className={"card card-hover h-100 border-0 shadow-sm text-decoration-none text-start w-100 align-items-stretch pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"} data-bs-toggle={"modal"} data-bs-target="#salsaModal">
                  <div className={"card-body pt-3"}>
                    <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                      <img src={"/assets/img/services/icons/rocket.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                    </div>
                    <h2 className={"h4 d-inline-flex align-items-center"}>
                      Salsa Class Only(+ Social)
                      <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                    </h2>
                    <p className={"fs-sm text-body mb-0"}>Id eget blandit sapien cras massa lectus lorem placerat. Quam dolor commodo fermentum bibendum dictumst. Risus pretium eget at viverra eget. Sit neque adipiscing malesuada blandit justo, quam.</p>
                  </div>
                </button>
              </div>

              {/* Item */}
              <div className={"col py-4 my-2 my-sm-3"}>
                <button type="button" className={"card card-hover h-100 border-0 shadow-sm text-decoration-none text-start w-100 align-items-stretch pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"} data-bs-toggle={"modal"} data-bs-target="#bachataModal">
                  <div className={"card-body pt-3"}>
                    <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                      <img src={"/assets/img/services/icons/mobile-app.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                    </div>
                    <h2 className={"h4 d-inline-flex align-items-center"}>
                      Bachata Class Only (+ Social)
                      <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                    </h2>
                    <p className={"fs-sm text-body mb-0"}>Nunc, justo, diam orci, dictum purus convallis risus. Suscipit hendrerit at egestas id id blandit interdum est. Integer fames placerat turpis pretium quis hac leo lacus. Orci, dictum nunc mus quis semper eu bibendum enim, morbi.</p>
                  </div>
                </button>
              </div>

              {/* Item */}
              <div className={"col py-4 my-2 my-sm-3"}>
                <button type="button" className={"card card-hover h-100 border-0 shadow-sm text-decoration-none text-start w-100 align-items-stretch pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"} data-bs-toggle={"modal"} data-bs-target="#socialModal">
                  <div className={"card-body pt-3"}>
                    <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                      <img src={"/assets/img/services/icons/analytics.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                    </div>
                    <h2 className={"h4 d-inline-flex align-items-center"}>
                      Social Only
                      <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                    </h2>
                    <p className={"fs-sm text-body mb-0"}>Gravida eget euismod tempus diam dignissim quam. Dignissim magnis blandit faucibus convallis augue nisl, etiam. Feugiat ut molestie non arcu senectus sed. Diam pellentesque sit mattis nec amet varius nunc a sed.</p>
                  </div>
                </button>
              </div>
            </div>
          </section>
        </div>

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


      <DarkFooterV2 />

      <div className="modal fade" id="salsaBachataModal" tabIndex={-1} role="dialog" aria-labelledby="salsaBachataModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="salsaBachataModalLabel">Salsa & Bachata Classes (+ Social)</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p className="mb-0">Hello</p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="salsaModal" tabIndex={-1} role="dialog" aria-labelledby="salsaModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="salsaModalLabel">Salsa Class Only (+ Social)</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p className="mb-0">Hello</p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="bachataModal" tabIndex={-1} role="dialog" aria-labelledby="bachataModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="bachataModalLabel">Bachata Class Only (+ Social)</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p className="mb-0">Hello</p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="socialModal" tabIndex={-1} role="dialog" aria-labelledby="socialModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="socialModalLabel">Social Only</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">

              <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"observer\": true,\n          \"observeParents\": true,\n          \"pagination\": {\n            \"el\": \"#social-swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"560\": {\n              \"slidesPerView\": 2\n            },\n            \"992\": {\n              \"slidesPerView\": 2\n            },\n            \"1200\": {\n              \"slidesPerView\": 4\n            }\n          }\n        }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Drop-In - $10</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 1 Social</p>
                      </div>
                      <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart fs-lg me-1"}></i>
                          <span className={"fs-sm"}>Add to cart</span>
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Flex Pass - $25</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 4 Socials</p>
                      </div>
                      <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart fs-lg me-1"}></i>
                          <span className={"fs-sm"}>Add to cart</span>
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>6-Week Pass - $35</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 6 Socials</p>
                      </div>
                      <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart fs-lg me-1"}></i>
                          <span className={"fs-sm"}>Add to cart</span>
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card bg-primary p-md-3 p-2 border-0 shadow-sm h-100 mx-2"}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2 me-1"}>Tuesday & Thursday</div>
                        </div>
                        <h3 className={"h6 text-white"}>
                          6-Week Pass (Both Days) - $55
                        </h3>
                        <p className={"mb-0 text-white fs-xs"}>Value: 12 Socials</p>
                      </div>
                      <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                        <div className={"d-flex text-white align-items-center me-3"}>
                          <i className={"bx bx-cart fs-lg me-1"}></i>
                          <span className={"fs-sm"}>Add to cart</span>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
                <div id="social-swiper-pagination" className={"swiper-pagination position-relative pt-2 mt-3"}></div>
              </div>



            </div>
          </div>
        </div>
      </div>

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
