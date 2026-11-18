import { useRef, type JSX, useEffect } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import { DarkNavbar, HomeFooter } from '../components/index.ts'

/** Converted from src/pages/services-v1.html. Original HTML was not modified. */
export default function PackagesPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)

  // Makes sure React elements are loaded before scrolling to it
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, []);

  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


      {/* Page loading spinner */}
      <DarkNavbar type="relative" />


      {/* Page wrapper for sticky footer */}
      {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
      <main className={"page-wrapper position-relative zindex-2 mb-md-5"}>


        {/* Hero */}
        <section className={"bg-dark py-4"} data-bs-theme={"dark"}>
          <div className={"container pb-2 py-lg-3"}>

            {/* Breadcrumb */}
            <nav className={"pb-4 mb-lg-3"} aria-label={"breadcrumb"}>
              <ol className={"breadcrumb justify-content-center justify-content-lg-start mb-0"}>
                <li className={"breadcrumb-item"}>
                  <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
                </li>
                <li className={"breadcrumb-item active"} aria-current={"page"}>Packages</li>
              </ol>
            </nav>
          </div>
          <div style={{ "height": "300px" }}></div>
        </section>

        {/* Pricing plans */}
        <section className={"container position-relative zindex-2"} style={{ "marginTop": "-350px" }} id="comparison">
          <div className={"price-switch-wrapper"}>
            <div className={"pb-2 pb-lg-3"} data-bs-theme={"dark"}>
              <div className={"form-check form-switch price-switch justify-content-center mt-2 mb-4"} data-bs-toggle={"price"}>
                <input type={"checkbox"} className={"form-check-input"} id={"pricing"} />
                <label className={"form-check-label"} htmlFor={"pricing"}>Drop-In Prices</label>
                <label className={"form-check-label d-flex align-items-start"} htmlFor={"pricing"}>Session Passes</label>
              </div>
            </div>
            <div className={"table-responsive-lg"}>
              <div className={"d-flex align-items-center pb-4"}>

                {/* Pricing plan */}
                <div className={"border rounded-3 rounded-end-0 shadow-sm me-n1"} style={{ "width": "32%", "minWidth": "16rem" }}>
                  <div className={"card bg-light h-100 border-0 border-end rounded-end-0 py-3 py-sm-4 py-lg-5"}>
                    <div className={"card-body text-center"}>
                      <h3 className={"mb-2"}>Salsa or Bachata Class</h3>
                      <div className={"fs-lg pb-4 mb-3"}>One class and social</div>
                      <div className={"display-5 text-dark mb-1"} data-monthly-price={""}>$18</div>
                      <div className={"d-none display-5 text-dark mb-1"} data-annual-price={""}>$9</div>
                      <div className={"text-muted mb-5"}>per entry (after division)</div>
                    </div>
                    <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                      <a href={"#packages"} className={"btn btn-outline-primary btn-lg"}>Select class</a>
                    </div>
                  </div>
                </div>

                {/* Featurd pricing plan */}
                <div className={"bg-primary position-relative rounded-3 shadow-primary shadow-dark-mode-none zindex-2 p-4"} style={{ "width": "36%", "minWidth": "18rem" }}>
                  <div className={"card bg-transparent border-light py-3 py-sm-4 py-lg-5"}>
                    <div className={"card-body text-light text-center"}>
                      <h3 className={"text-light mb-2"}>Combo (Salsa & Bachata) Class</h3>
                      <div className={"fs-lg opacity-70 pb-4 mb-3"}>Two classes and social</div>
                      <div className={"display-5 mb-1"} data-monthly-price={""}>$22</div>
                      <div className={"d-none display-5 mb-1"} data-annual-price={""}>$6</div>
                      <div className={"opacity-50 mb-5"}>per entry (after division)</div>
                    </div>
                    <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                      <a href={"/checkout"} className={"btn btn-light btn-lg shadow-secondary"}>Add to cart</a>
                    </div>
                  </div>
                </div>

                {/* Pricing plan */}
                <div className={"border rounded-3 rounded-start-0 shadow-sm"} style={{ "width": "32%", "minWidth": "16rem" }}>
                  <div className={"card bg-light h-100 border-0 rounded-start-0 py-3 py-sm-4 py-lg-5"}>
                    <div className={"card-body text-center"}>
                      <h3 className={"mb-2"}>Social Dance Party</h3>
                      <div className={"fs-lg pb-4 mb-3"}>Access to social only</div>
                      <div className={"display-5 text-dark mb-1"} data-monthly-price={""}>$10</div>
                      <div className={"d-none display-5 text-dark mb-1"} data-annual-price={""}>$5</div>
                      <div className={"text-muted mb-5"}>per entry (after division)</div>
                    </div>
                    <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                      <a href={"#prices"} className={"btn btn-outline-primary btn-lg"}>Select pass</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Page title + Services grid */}
        <section className={"container"} id="packages">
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
                  <p className={"fs-sm text-body mb-0"}>Take both salsa and bachata classes, then stay for the social included with your package. A full evening to work on both styles and practise what you’ve learned on the dance floor.</p>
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
                  <p className={"fs-sm text-body mb-0"}>Only have eyes for salsa? That’s okay! We won’t take it personally. Choose a salsa drop-in, package, or pass, and your social entry is included so you can keep dancing after class.</p>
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
                  <p className={"fs-sm text-body mb-0"}>Bachata more your thing? You can stick with what you love. Choose a bachata drop-in, package, or pass, with the evening’s social included for when class ends and you’re not ready to leave.</p>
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
                  <p className={"fs-sm text-body mb-0"}>Skip the classes and join us afterwards for social dancing. This option covers entry to the social, giving you time to dance, meet other dancers, and practise steps you already know. Come join us for the party!</p>
                </div>
              </button>
            </div>
          </div>
        </section>


        {/* Plans comparison */}
        <section className={"container pt-5 mt-md-3 mt-lg-5 pb-md-5"} id="prices">
          <div className={"row align-items-center"}>
            <div className={"col-md-4 text-center text-md-start"}>
              <h2 className={"h1 mb-4"}>Pricing Chart</h2>
              <p className={"fs-lg mb-md-0"}>Choose the option that makes the most sense for your learning schedule.</p>
            </div>
            <div className={"col-md-8"}>
              <div className={"row row-cols-1 row-cols-md-3"}>
                <div className={"col d-none d-md-block text-md-center pb-2 mb-4"}>
                  <h3 className={"h5 mb-2 mb-md-3"}>Price per Class</h3>
                </div>
                <div className={"col text-md-center pb-2 mb-4"}>
                  <h3 className={"h5 mb-2 mb-md-3"}>Total Price</h3>
                  <ul className={"d-md-none list-unstyled"}>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>Combo Flex Pass</a> <span className={"badge bg-faded-success text-success fs-xs fw-normal"}>Good Value</span> <span className={"badge bg-warning fs-xs fw-normal text-dark"}>Popular</span></span>
                      <span className={"fw-normal text-nowrap"}>$60</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2 bg-secondary"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>Bachata/Salsa Flex Pass</a> <span className={"badge bg-danger fs-xs fw-normal"}>One Dance Only</span></span>
                      <span className={"fw-normal text-nowrap"}>$40</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>Social Flex Pass</a> <span className={"badge bg-faded-success text-success fs-xs fw-normal"}>Good Value</span> <span className={"badge bg-warning fs-xs fw-normal text-dark"}>Popular</span></span>
                      <span className={"fw-normal text-nowrap"}>$25</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2 bg-secondary"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Combo Pass</a> <span className={"badge bg-success fs-xs fw-normal"}>Best Value</span> <span className={"badge bg-warning fs-xs fw-normal text-dark"}>Popular</span></span>
                      <span className={"fw-normal text-nowrap"}>$75</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Bachata/Salsa Pass</a> <span className={"badge bg-danger fs-xs fw-normal"}>One Dance Only</span></span>
                      <span className={"fw-normal text-nowrap"}>$55</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2 bg-secondary"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Social Pass</a> <span className={"badge bg-success fs-xs fw-normal"}>Great Value</span></span>
                      <span className={"fw-normal text-nowrap"}>$30</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>Combo Drop-In</a></span>
                      <span className={"fw-normal text-nowrap"}>$22</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2 bg-secondary"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>Bachata/Salsa Drop-In</a> <span className={"badge bg-danger fs-xs fw-normal"}>One Dance Only</span></span>
                      <span className={"fw-normal text-nowrap"}>$18</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>Social Drop-In</a> <span className={"badge bg-warning text-dark fs-xs fw-normal"}>Popular</span></span>
                      <span className={"fw-normal text-nowrap"}>$10</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2 bg-secondary"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Combo Super Pass</a> <span className={"badge bg-success fs-xs fw-normal"}>Best Value</span> <span className={"badge bg-info fs-xs fw-normal"}>Both Days</span></span>
                      <span className={"fw-normal text-nowrap"}>$120</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Bachata/Salsa Super Pass</a> <span className={"badge bg-info fs-xs fw-normal"}>Both Days</span></span>
                      <span className={"fw-normal text-nowrap"}>$90</span>
                    </li>
                    <li className={"d-flex align-items-center justify-content-between flex-wrap gap-2 p-2 bg-secondary"}>
                      <span className={"text-dark fw-medium"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Social Super Pass</a> <span className={"badge bg-info fs-xs fw-normal"}>Both Days</span></span>
                      <span className={"fw-normal text-nowrap"}>$60</span>
                    </li>
                  </ul>
                </div>
                <div className={"col d-none d-md-block text-md-center mb-3"}>
                  <h3 className={"h5 mb- mb-md-3"}>Savings</h3>
                  <p className="text-muted fs-sm mt-n3"><em>Compared to drop-in prices</em></p>
                </div>
              </div>
            </div>
          </div>
          <div className={"d-none d-md-block pt-5 mt-2 pb-4"}>
            <div className={"row g-0"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>Combo Flex Pass</a> <span className="badge bg-faded-success d-none d-lg-inline text-success fs-xs fw-normal">Good Value</span> <span className="badge bg-warning d-none d-lg-inline fs-xs fw-normal text-dark">Popular</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}>$8/class</div>
                  <div className={"col position-relative bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$60</span>
                    <span className={"position-absolute start-0 bottom-100 w-100 bg-primary rounded-3 rounded-bottom-0"} style={{ "height": "2rem" }}></span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-success text-success">-27%</span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0 bg-secondary rounded-3"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>Bachata/Salsa Flex Pass</a> <span className="badge bg-danger d-none d-lg-inline fs-xs fw-normal">One Dance Only</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4"}>$10/class</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$40</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-success text-success">-45%</span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>Social Flex Pass</a> <span className="badge bg-faded-success d-none d-lg-inline text-success fs-xs fw-normal">Good Value</span> <span className="badge bg-warning d-none d-lg-inline fs-xs fw-normal text-dark">Popular</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4"}>$6/social</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$25</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-success text-success">-40%</span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0 bg-secondary rounded-3"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Combo Pass</a> <span className="badge d-none d-lg-inline bg-success fs-xs fw-normal">Best Value</span> <span className="badge d-none d-lg-inline bg-warning fs-xs fw-normal text-dark">Popular</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4"}>$6/class</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$75</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-success text-success fs-lg">-45%</span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Bachata/Salsa Pass</a> <span className="badge d-none d-lg-inline bg-danger fs-xs fw-normal">One Dance Only</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4"}>$9/class</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$55</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-success text-success fs-lg">-50%</span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0 bg-secondary rounded-3"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Social Pass</a> <span className="badge d-none d-lg-inline bg-success fs-xs fw-normal">Great Value</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4"}>$5/social</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$30</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-success text-success fs-lg">-50%</span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>Combo Drop-In</a></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}>$11/class</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$22</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-dark"><span className="text-dark">0%</span></span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0 bg-secondary rounded-3"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>Bachata/Salsa Drop-In</a> <span className="badge bg-danger d-none d-lg-inline fs-xs fw-normal">One Dance Only</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}>$18/class</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$18</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-dark"><span className="text-dark">0%</span></span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>Social Drop-In</a> <span className="badge bg-warning d-none d-lg-inline text-dark fs-xs fw-normal">Popular</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}>$10/social</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$10</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-faded-dark"><span className="text-dark">0%</span></span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0 bg-secondary rounded-3"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Combo Super Pass</a> <span className="badge bg-success d-none d-lg-inline fs-xs fw-normal">Best Value</span> <span className="badge bg-info d-none d-lg-inline fs-xs fw-normal">Both Days</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}>$5/class</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$120</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-success">-55%</span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Bachata/Salsa Super Pass</a> <span className="badge bg-info fs-xs fw-normal d-none d-lg-inline">Both Days</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}>$8/class</div>
                  <div className={"col bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$90</span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-success">-60%</span></div>
                </div>
              </div>
            </div>
            <div className={"row g-0 bg-secondary rounded-3"}>
              <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}><a href={"/shop"} className={"text-decoration-none"}>6-Week Social Super Pass</a> <span className="badge bg-info fs-xs fw-normal d-none d-lg-inline">Both Days</span></div>
              <div className={"col-md-8 text-center d-flex"}>
                <div className={"row row-cols-3 g-0 w-100 align-items-stretch"}>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}>$5/social</div>
                  <div className={"col position-relative bg-primary px-2 py-4 d-flex align-items-center justify-content-center"}>
                    <span className={"text-white fs-xl text-center"}>$60</span>
                    <span className={"position-absolute start-0 top-100 w-100 bg-primary rounded-3 rounded-top-0"} style={{ "height": "2rem" }}></span>
                  </div>
                  <div className={"col px-2 py-4 d-flex align-items-center justify-content-center"}><span className="badge bg-success">-55%</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>


      {/* Footer */}
      <HomeFooter />

      {/* TURN INTO REACT COMPONENTS */}
      <div className="modal fade" id="salsaBachataModal" tabIndex={-1} role="dialog" aria-labelledby="salsaBachataModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="salsaBachataModalLabel">Salsa & Bachata Classes (+ Social)</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">

              <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"observer\": true,\n          \"observeParents\": true,\n          \"pagination\": {\n            \"el\": \"#combo-swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"560\": {\n              \"slidesPerView\": 2\n            },\n            \"992\": {\n              \"slidesPerView\": 2\n            },\n            \"1200\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Combo Drop-In - $22</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 1 Class + 1 Social</p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                          <div className={"d-flex align-items-center me-3"}>
                            <i className={"bx bx-cart fs-lg text-dark me-1"}></i>
                            <span className={"fs-sm text-dark"}>Add to cart</span>
                          </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Combo Flex Pass - $60</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 4 Classes + 4 Socials</p>
                        <p className={"mb-0 fs-xs"}><strong><em>(never expires)</em></strong></p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                            <span className={"fs-sm text-dark"}>Add to cart</span>
                          </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Combo 6-Week Pass - $75</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 6 Classes + 6 Socials</p>
                        <p className={"mb-0 fs-xs"}><strong><em>(expires every 6-Week Session)</em></strong></p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                            <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                            <span className={"fs-sm text-dark"}>Add to cart</span>
                          </div>
                        </a>
                      </div>
                    </article>
                  </div>

                </div>
                <div id="combo-swiper-pagination" className={"swiper-pagination position-relative pt-2 mt-3"}></div>
              </div>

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

              <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"observer\": true,\n          \"observeParents\": true,\n          \"pagination\": {\n            \"el\": \"#salsa-swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"560\": {\n              \"slidesPerView\": 2\n            },\n            \"992\": {\n              \"slidesPerView\": 2\n            },\n            \"1200\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Salsa Drop-In - $18</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 1 Class + 1 Social</p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Salsa Flex Pass - $40</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 4 Classes + 4 Socials</p>
                        <p className={"mb-0 fs-xs"}><strong><em>(never expires)</em></strong></p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Salsa 6-Week Pass - $55</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 6 Classes + 6 Socials</p>
                        <p className={"mb-0 fs-xs"}><strong><em>(expires every 6-Week Session)</em></strong></p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
                      </div>
                    </article>
                  </div>

                </div>
                <div id="salsa-swiper-pagination" className={"swiper-pagination position-relative pt-2 mt-3"}></div>
              </div>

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
              <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"observer\": true,\n          \"observeParents\": true,\n          \"pagination\": {\n            \"el\": \"#bachata-swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"560\": {\n              \"slidesPerView\": 2\n            },\n            \"992\": {\n              \"slidesPerView\": 2\n            },\n            \"1200\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Bachata Drop-In - $18</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 1 Class + 1 Social</p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Bachata Flex Pass - $40</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 4 Classes + 4 Socials</p>
                        <p className={"mb-0 fs-xs"}><strong><em>(never expires)</em></strong></p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Bachata 6-Week Pass - $55</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 6 Classes + 6 Socials</p>
                        <p className={"mb-0 fs-xs"}><strong><em>(expires every 6-Week Session)</em></strong></p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
                      </div>
                    </article>
                  </div>

                </div>
                <div id="bachata-swiper-pagination" className={"swiper-pagination position-relative pt-2 mt-3"}></div>
              </div>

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

              <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"observer\": true,\n          \"observeParents\": true,\n          \"pagination\": {\n            \"el\": \"#social-swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"560\": {\n              \"slidesPerView\": 2\n            },\n            \"992\": {\n              \"slidesPerView\": 2\n            },\n            \"1200\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Social Drop-In - $10</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 1 Social</p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Social Flex Pass - $25</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 4 Socials</p>
                        <p className={"mb-0 fs-xs"}><strong><em>(never expires)</em></strong></p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide py-3"}>
                    <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary mx-2"} style={{ "height": "250px" }}>
                      <div className={"card-body pb-0"}>
                        <div className={"d-flex align-items-center mb-3"}>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2 me-1"}>Tuesday</div>
                          <div className={"badge fs-sm bg-dark text-decoration-none position-relative zindex-2"}>Thursday</div>
                        </div>
                        <h3 className={"h6"}>
                          <div>Social 6-Week Pass - $30</div>
                        </h3>
                        <p className={"mb-0 fs-xs"}>Value: 6 Socials</p>
                        <p className={"mb-0 fs-xs"}><strong><em>(expires every 6-Week Session)</em></strong></p>
                      </div>
                      <div className={"card-footer d-flex position-absolute bottom-0 ms-4 align-items-center py-4 text-muted border-top-0"}>
                        <a href={""} className={"text-decoration-none"}>
                        <div className={"d-flex align-items-center me-3"}>
                          <i className={"bx bx-cart text-dark fs-lg me-1"}></i>
                          <span className={"fs-sm text-dark"}>Add to cart</span>
                        </div>
                        </a>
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
      {/* TURN INTO REACT COMPONENTS */}

      {/* Back to top button */}
      <a href={"#top"} className={"btn-scroll-top"} data-scroll={""}>
        <span className={"btn-scroll-top-tooltip text-muted fs-sm me-2"}>Top</span>
        <i className={"btn-scroll-top-icon bx bx-chevron-up"}></i>
      </a>


    </div>
  )
}
