import { useRef, type JSX, useEffect } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import HomeNavbar from '../components/HomeNavbar'
import { HomeFooter } from '../components'

/** Converted from src/pages/services-v2.html. Original HTML was not modified. */
export default function ServicesPage(): JSX.Element {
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


      {/* Navbar */}
      <HomeNavbar type="relative" />


      {/* Page wrapper for sticky footer */}
      {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
      <main className={"page-wrapper"}>


        {/* Breadcrumb */}
        <nav className={"container py-4 mb-lg-2"} aria-label={"breadcrumb"}>
          <ol className={"breadcrumb pt-lg-3 mb-0"}>
            <li className={"breadcrumb-item"}>
              <a href={"/"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
            </li>
            <li className={"breadcrumb-item active"} aria-current={"page"}>Services</li>
          </ol>
        </nav>


        {/* Page title */}
        <h1 className={"container pb-4 mt-n1 mt-lg-0"}>What We Offer</h1>


        {/* Classes */}
        <section className={"container mb-md-3 mb-lg-5 pb-5"} id="classes">
          <div className={"row"}>
            <div className={"col-md-6 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <div className={"pe-lg-5"}>
                <img src={"/assets/img/services/service01.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </div>
            <div className={"col-md-6"}>
              <h2 className={"h3 mb-sm-4"}>Classes</h2>
              <p className={"d-md-none d-xl-block pb-2 pb-md-3 mb-3"}>Our salsa and bachata classes are divided into three levels: brand-new dancers, beginner-intermediate, and intermediate-advanced. After a shared warm-up, instructors break down the pattern of the day step-by-step, adding to the sequence as the class progresses. Each group practices with music twice during the class to consolidate their learning.</p>
              <div className={"border rounded-3 mb-4 mb-lg-5"}>
                <div className={"row row-cols-1 row-cols-sm-2 g-0"}>
                  <div className={"col d-flex align-items-center border-end-sm border-bottom p-3"}>
                    <img src={"/assets/img/services/icons/digital.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Guided Practice</h3>
                      <p className={"fs-xs mb-0"}>Learn with instructed support</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-bottom p-3"}>
                    <img src={"/assets/img/services/icons/chart.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Detailed Breakdowns</h3>
                      <p className={"fs-xs mb-0"}>Understand theory and application</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-end-sm p-3"}>
                    <img src={"/assets/img/services/icons/marketing.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Fundamental Focused</h3>
                      <p className={"fs-xs mb-0"}>Build a strong foundation</p>
                    </div>
                  </div>
                  <hr className={"d-sm-none"} />
                  <div className={"col d-flex align-items-center p-3"}>
                    <img src={"/assets/img/services/icons/cybersecurity.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Rhythm Matching</h3>
                      <p className={"fs-xs mb-0"}>Match your steps to the music</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"d-flex flex-column flex-sm-row"}>
                <a href={"/shop"} className={"btn btn-primary mb-3 mb-sm-0 me-sm-3"}>Buy class packages</a>
                <a href={"/packages#packages"} className={"btn btn-outline-primary"}>
                  Learn more
                  <i className={"bx bx-right-arrow-alt fs-xl ms-2 me-n1"}></i>
                </a>
              </div>
            </div>
          </div>
        </section>


        {/* Socials */}
        <section className={"container pt-2 pt-lg-3 mb-md-3 mb-lg-5 pb-5"} id="socials">
          <div className={"row"}>
            <div className={"col-md-6 order-md-2 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <div className={"ps-lg-5"}>
                <img src={"/assets/img/services/service02.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </div>
            <div className={"col-md-6 ordr-md-1"}>
              <h2 className={"h3 mb-sm-4"}>Socials</h2>
              <ul className={"list-unstyled d-md-none d-xl-block pb-2 pb-md-3 mb-3"}>
                <li className={"d-flex align-items-center mb-2"}>
                  <i className={"bx bx-check lead text-primary me-2"}></i>
                  Social party after class allows you to show off your new moves with others
                </li>
                <li className={"d-flex align-items-center mb-2"}>
                  <i className={"bx bx-check lead text-primary me-2"}></i>
                  Our socials are welcome and encouraged for dancers of all levels
                </li>
                <li className={"d-flex align-items-center"}>
                  <i className={"bx bx-check lead text-primary me-2"}></i>
                  Salsa and bachata are played alternately, so youcan dance to both styles
                </li>
              </ul>
              <div className={"border rounded-3 mb-4 mb-lg-5"}>
                <div className={"row row-cols-1 row-cols-sm-2 g-0"}>
                  <div className={"col d-flex align-items-center border-end-sm border-bottom p-3"}>
                    <img src={"/assets/img/services/icons/insurance.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Lights Out</h3>
                      <p className={"fs-xs mb-0"}>Dimmed lights sets the dancing mood</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-bottom p-3"}>
                    <img src={"/assets/img/services/icons/banking.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Free Freezies</h3>
                      <p className={"fs-xs mb-0"}>Cool down between your dances</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-end-sm p-3"}>
                    <img src={"/assets/img/services/icons/payments.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Safe Environment</h3>
                      <p className={"fs-xs mb-0"}>Strict 'no harassment' policy enforced</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-end-sm p-3"}>
                    <img src={"/assets/img/services/icons/payments.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Ambassador Program</h3>
                      <p className={"fs-xs mb-0"}>Volunteers to dance with newcomers</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"d-flex flex-column flex-sm-row"}>
                <a href={"/shop"} className={"btn btn-primary mb-3 mb-sm-0 me-sm-3"}>Buy Social Pass</a>
                <a href={"/packages#packages"} className={"btn btn-outline-primary"}>
                  Learn more
                  <i className={"bx bx-right-arrow-alt fs-xl ms-2 me-n1"}></i>
                </a>
              </div>
            </div>
          </div>
        </section>


        {/* Privates */}
        <section className={"container pt-2 pt-lg-3 mb-md-3 mb-lg-5 pb-5"} id="privates" >
          <div className={"row"}>
            <div className={"col-md-6 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <div className={"pe-lg-5"}>
                <img src={"/assets/img/services/service03.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </div>
            <div className={"col-md-6"}>
              <h2 className={"h3 mb-sm-4"}>Private Lessons</h2>
              <p className={"d-md-none d-xl-block pb-2 pb-md-3 mb-3"}>Private lessons offer concentrated one-on-one instruction in salsa or bachata, tailored to your level and goals. Work at your own pace, ask questions, and get detailed feedback on steps, technique, or patterns you’d like to improve.</p>
              <div className={"border rounded-3 mb-4 mb-lg-5"}>
                <div className={"row row-cols-1 row-cols-sm-2 g-0"}>
                  <div className={"col d-flex align-items-center border-end-sm border-bottom p-3"}>
                    <img src={"/assets/img/services/icons/asset.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Personal Attention</h3>
                      <p className={"fs-xs mb-0"}>Get undivided focus on your dancing</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-bottom p-3"}>
                    <img src={"/assets/img/services/icons/operations.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Flexible Pace</h3>
                      <p className={"fs-xs mb-0"}>Learn at a speed that suits your level</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-end-sm p-3"}>
                    <img src={"/assets/img/services/icons/finance.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Technique Refinement</h3>
                      <p className={"fs-xs mb-0"}>Make small adjustments that matter</p>
                    </div>
                  </div>
                  <hr className={"d-sm-none"} />
                  <div className={"col d-flex align-items-center p-3"}>
                    <img src={"/assets/img/services/icons/audit.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Custom Content</h3>
                      <p className={"fs-xs mb-0"}>Lessons shaped around your goals</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"d-flex flex-column flex-sm-row"}>
                <a href={"/about#team"} className={"btn btn-outline-primary"}>
                  Ask instructor if they offer private lessons
                  <i className={"bx bx-right-arrow-alt fs-xl ms-2 me-n1"}></i>
                </a>
              </div>
            </div>
          </div>
        </section>


        {/* Academy */}
        <section className={"container pt-2 pt-lg-3 mb-md-3 mb-lg-5 pb-5"} id="academy">
          <div className={"row"}>
            <div className={"col-md-6 order-md-2 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <div className={"ps-lg-5"}>
                <img src={"/assets/img/services/service02.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </div>
            <div className={"col-md-6 ordr-md-1"}>
              <h2 className={"h3 mb-sm-4"}>Vibe Academy</h2>
              <ul className={"list-unstyled d-md-none d-xl-block pb-2 pb-md-3 mb-3"}>
                <li className={"d-flex align-items-center mb-2"}>
                  <i className={"bx bx-check lead text-primary me-2"}></i>
                  Sagittis quam egestas sit sit convallis turpis sit augue interdum morbi.
                </li>
                <li className={"d-flex align-items-center mb-2"}>
                  <i className={"bx bx-check lead text-primary me-2"}></i>
                  Sollicitudin cursus habitasse adipiscing est sed aenean sapien.
                </li>
                <li className={"d-flex align-items-center"}>
                  <i className={"bx bx-check lead text-primary me-2"}></i>
                  At arcu arcu morbi scelerisque nibh. Quam velit fermentum porta facilisi massa.
                </li>
              </ul>
              <div className={"border rounded-3 mb-4 mb-lg-5"}>
                <div className={"row row-cols-1 row-cols-sm-2 g-0"}>
                  <div className={"col d-flex align-items-center border-end-sm border-bottom p-3"}>
                    <img src={"/assets/img/services/icons/insurance.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Smaller Class</h3>
                      <p className={"fs-xs mb-0"}>Nunc dui aliquam volutpat augue.</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-bottom p-3"}>
                    <img src={"/assets/img/services/icons/banking.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Progressive Growth</h3>
                      <p className={"fs-xs mb-0"}>Habitasse adipiscing aenean sapien.</p>
                    </div>
                  </div>
                  <div className={"col d-flex align-items-center border-end-sm p-3"}>
                    <img src={"/assets/img/services/icons/payments.svg"} width={48} alt={"Icon"} />
                    <div className={"ps-2 ms-1"}>
                      <h3 className={"h6 mb-0"}>Consistent Group</h3>
                      <p className={"fs-xs mb-0"}>At faucibus molestie egestas sed.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"d-flex flex-column flex-sm-row"}>
                <a href={"#"} className={"btn btn-primary mb-3 mb-sm-0 me-sm-3"}>Send request</a>
                <a href={"#"} className={"btn btn-outline-primary"}>
                  Learn more
                  <i className={"bx bx-right-arrow-alt fs-xl ms-2 me-n1"}></i>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={"container"} id="special-events">
          <div className={"position-relative bg-dark rounded-3 overflow-hidden px-3 py-5 mb-5"}>
            <span className={"position-absolute top-0 start-0 w-100 h-100"} style={{ "backgroundColor": "rgba(255, 255, 255, .05)" }}></span>
            <div className={"position-relative zindex-5 text-center my-xl-3 py-1 py-md-4 py-lg-5 px-0 px-md-5"}>
              <p className={"lead text-light opacity-70 mb-3"}>We Also Host Special Events</p>
              <h2 className={"h1 text-light pb-3 pb-lg-0 mb-lg-5"}>Performances - Live Bands - Birthdays - Galas - Charities</h2>
              <a href={"#"} className={"btn btn-primary btn-lg"}>Keep up to date</a>
            </div>
          </div>
        </section>


      </main>

      <HomeFooter />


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
