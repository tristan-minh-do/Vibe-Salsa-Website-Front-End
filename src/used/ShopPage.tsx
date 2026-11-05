import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import { HomeFooter, HomeNavbar } from '../components/index'

/** Converted from src/pages/portfolio-courses.html. Original HTML was not modified. */
const packages = [
  { title: 'Combo Flex Pass', detail: 'Salsa & Bachata Classes (+ Social)', value: '4 Classes + 4 Socials', price: '$60', unit: '$8/class', term: 'Never expires', image: '01.jpg' },
  { title: 'Salsa Flex Pass', detail: 'Salsa Class (+ Social)', value: '4 Classes + 4 Socials', price: '$40', unit: '$10/class', term: 'Never expires', image: '02.jpg' },
  { title: 'Bachata Flex Pass', detail: 'Bachata Class (+ Social)', value: '4 Classes + 4 Socials', price: '$40', unit: '$10/class', term: 'Never expires', image: '04.jpg' },
  { title: 'Social Flex Pass', detail: 'Social Only', value: '4 Socials', price: '$25', unit: '$6/social', term: 'Never expires', image: '03.jpg' },
  { title: '6-Week Combo Pass', detail: 'Salsa & Bachata Classes (+ Social)', value: '6 Classes + 6 Socials', price: '$75', unit: '$6/class', term: '6-week session', image: '04.jpg' },
  { title: '6-Week Salsa Pass', detail: 'Salsa Class (+ Social)', value: '6 Classes + 6 Socials', price: '$55', unit: '$9/class', term: '6-week session', image: '05.jpg' },
  { title: '6-Week Bachata Pass', detail: 'Bachata Class (+ Social)', value: '6 Classes + 6 Socials', price: '$55', unit: '$9/class', term: '6-week session', image: '06.jpg' },
  { title: '6-Week Social Pass', detail: 'Social Only', value: '6 Socials', price: '$30', unit: '$5/social', term: '6-week session', image: '06.jpg' },
  { title: 'Combo Drop-In', detail: 'Salsa & Bachata Classes (+ Social)', value: '1 Class + 1 Social', price: '$22', unit: '$11/class', term: '1 visit', image: '07.jpg' },
  { title: 'Salsa Drop-In', detail: 'Salsa Class (+ Social)', value: '1 Class + 1 Social', price: '$18', unit: '$18/class', term: '1 visit', image: '08.jpg' },
  { title: 'Bachata Drop-In', detail: 'Bachata Class (+ Social)', value: '1 Class + 1 Social', price: '$18', unit: '$18/class', term: '1 visit', image: '09.jpg' },
  { title: 'Social Drop-In', detail: 'Social Only', value: '1 Social', price: '$10', unit: '$10/social', term: '1 visit', image: '09.jpg' },
  { title: '6-Week Combo Super Pass', detail: 'Salsa & Bachata Classes (+ Social)', value: 'Both class days', price: '$120', unit: '$5/class', term: '6-week session', image: '01.jpg' },
  { title: '6-Week Salsa Super Pass', detail: 'Salsa Class (+ Social)', value: 'Both class days', price: '$90', unit: '$8/class', term: '6-week session', image: '05.jpg' },
  { title: '6-Week Bachata Super Pass', detail: 'Bachata Class (+ Social)', value: 'Both class days', price: '$90', unit: '$8/class', term: '6-week session', image: '02.jpg' },
  { title: '6-Week Social Super Pass', detail: 'Social Only', value: 'Both social nights', price: '$60', unit: '$5/social', term: '6-week session', image: '03.jpg' },
]

export default function ShopPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


    {/* Page loading spinner */}
    
    <HomeNavbar type="relative" />

    {/* Page wrapper for sticky footer */}
    {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
    <main className={"page-wrapper"}>


      {/* Page content */}
      <section className={"container"}>


        {/* Breadcrumb */}
        <nav className={"pt-4 mt-lg-3"} aria-label={"breadcrumb"}>
          <ol className={"breadcrumb mb-0"}>
            <li className={"breadcrumb-item"}>
              <a href={"landing-online-courses.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
            </li>
            <li className={"breadcrumb-item active"} aria-current={"page"}>Shop</li>
          </ol>
        </nav>


        {/* Page title + Filters */}
        <div className={"d-lg-flex align-items-center justify-content-between py-4 mt-lg-2"}>
          <h1 className={"me-3"}>Packages</h1>
          <div className={"d-md-flex mb-3"}>
            <select className={"form-select me-md-4 bg-body mb-2 mb-md-0"} style={{ "minWidth": "240px" }}>
              <option value={"All"}>All categories</option>
              <option value={"Web Development"}>Drop-Ins</option>
              <option value={"Mobile Development"}>Salsa</option>
              <option value={"Programming"}>Bachata</option>
              <option value={"Game Development"}>Social</option>
              <option value={"Software Testing"}>Tuesdays</option>
              <option value={"Software Engineering"}>Thursdays</option>
              <option value={"Network & Security"}>Flex Passes</option>
            </select>
            <div className={"position-relative"} style={{ "minWidth": "300px" }}>
              <input type={"text"} className={"form-control pe-5"} placeholder={"Search packages"} />
              <i className={"bx bx-search text-nav fs-lg position-absolute top-50 end-0 translate-middle-y me-3"}></i>
            </div>
          </div>
        </div>


        {/* Packages grid */}
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-lg-3 gx-3 gx-md-4 mt-n2 mt-sm-0"}>
          {packages.map((item) => (
          <div className={"col pb-1 pb-lg-3 mb-4"} key={item.title}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"/packages"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={item.title}></a>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/" + item.image} className={"card-img-top"} alt={item.title} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"/packages"}>{item.title}</a>
                </h3>
                <p className={"fs-sm mb-2"}>{item.detail}</p>
                <p className={"fs-sm text-muted mb-2"}>{item.value}</p>
                <p className={"fs-lg fw-semibold text-primary mb-0"}>{item.price}</p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  {item.term}
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-purchase-tag fs-xl me-1"}></i>
                  {item.unit}
                </div>
              </div>
            </article>
          </div>
          ))}

        </div>

        {/* Pagination: Basic example */}
        <nav className={"mb-5"} aria-label={"Page navigation example"}>
          <ul className={"pagination justify-content-center"}>
            <li className={"page-item disabled"}>
              <span className={"page-link"}>
                <i className={"bx bx-chevron-left ms-n1 me-1"}></i>
                Prev
              </span>
            </li>
            <li className={"page-item active"} aria-current={"page"}>
              <span className={"page-link"}>
                1
                <span className={"visually-hidden"}>(current)</span>
              </span>
            </li>
            <li className={"page-item disabled"}>
              <span className={"page-link"}>
                Next
                <i className={"bx bx-chevron-right me-n1 ms-1"}></i>
              </span>
            </li>
          </ul>
        </nav>


      </section>
    </main>

    <HomeFooter />


    {/* Back to top button */}
    <a href={"#top"} className={"btn-scroll-top"} data-scroll={""}>
      <span className={"btn-scroll-top-tooltip text-muted fs-sm me-2"}>Top</span>
      <i className={"btn-scroll-top-icon bx bx-chevron-up"}></i>
    </a>


    {/* Main Theme Script */}
    
  

    </div>
  )
}
