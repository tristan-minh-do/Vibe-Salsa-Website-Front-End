import { useRef, type JSX, useState } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import { HomeFooter, HomeNavbar } from '../components/index'
import $ from "jquery";
import Modal from "./modal.tsx"
import packageOptions from './packages'
import { Toaster } from 'react-hot-toast'


let packages = packageOptions

export default function ShopPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)

  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")
  const [dance, setDance] = useState("")



  function changePage(event: any, value: number) {
    setPage(value)
    $(".page-link").removeClass("active")
    $(".page-item").removeClass("active")
    event.target.classList.add("active")
  }

  const itemsPerPage = 6
  var first = (page - 1) * itemsPerPage
  var last = first + itemsPerPage

  function handleSearch(event: any) {
    setSearch(event.target.value)
    setPage(1)
  }

  function danceSearch(event: any) {
    setDance(event.target.value)
    setPage(1)
  }

  function filterSelect(event: any) {
    const filteredCategory = event.target.value
    setCategory(filteredCategory)
    setPage(1)
  }

  const narrowedPackages = packages.filter((item) =>
    item.tags.includes(dance)
  )
  const filteredPackages = narrowedPackages.filter((item) =>
    item.tags.includes(category)
  )

  const keyword = search.trim().toLowerCase();
  const almostPackages = filteredPackages.filter((item) =>
    item.name.toLowerCase().includes(keyword)
  )

const searchedPackages = almostPackages.filter((item) =>
    item.day === "Tuesday" || item.day === ""
)


  const visiblePackages = searchedPackages.slice(first, last)
  const numberOfPages = Math.ceil(searchedPackages.length / itemsPerPage)
  const pageButton = []

  // If there are more than 1 page, show the page buttons
  if (numberOfPages > 1) {
    for (let i = 1; i <= numberOfPages; i++) {
      pageButton.push(
        <li className={"page-item"} aria-current={"page"} onClick={(event) => changePage(event, i)} style={{ cursor: "pointer" }}>
          <span className={page === i ? "page-link active" : "page-link"}>
            {i}
          </span>
        </li>
      )
    }

  }

  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


      {/* Page loading spinner */}

      <HomeNavbar type="relative" />
      <Toaster position="top-center" />

      {/* Page wrapper for sticky footer */}
      {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
      <main className={"page-wrapper"}>


        {/* Page content */}
        <section className={"container"}>


          {/* Breadcrumb */}
          <nav className={"pt-4 mt-lg-3"} aria-label={"breadcrumb"}>
            <ol className={"breadcrumb mb-0"}>
              <li className={"breadcrumb-item"}>
                <a href={"/"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
              </li>
              <li className={"breadcrumb-item active"} aria-current={"page"}>Shop</li>
              <li className="breadcrumb-item"><a href="/checkout">Checkout</a></li>
            </ol>
          </nav>


          {/* Page title + Filters */}
          <div className={"d-lg-flex align-items-center justify-content-between py-4 mt-lg-2"}>
            <h1 className={"me-3"}>Packages</h1>
            <div className={"d-md-flex mb-3"}>
              <select className={"form-select me-md-4 bg-body mb-2 mb-md-0"} style={{ "minWidth": "240px" }} onChange={danceSearch}>
                <option value={""}>All Dances</option>
                <option value={"combo"}>Combo</option>
                <option value={"salsa"}>Salsa</option>
                <option value={"bachata"}>Bachata</option>
                <option value={"social"}>Social</option>
              </select>
              <select className={"form-select me-md-4 bg-body mb-2 mb-md-0 fw-semibold"} style={{ "minWidth": "240px" }} onChange={filterSelect}>
                <option value={""} className="fw-semibold">All Passes</option>
                <option value={"6-week"} className="text-primary fw-semibold">Session Passes</option>
                <option value={"flex"} style={{ color: "#FFA23A" }} className="fw-semibold">Flex Passes</option>
                <option value={"drop-in"} style={{ color: "#FFD872" }} className="fw-semibold">Drop-Ins</option>
                <option value={"super"} className="text-dark fw-semibold">Super Passes</option>
              </select>
              <div className={"position-relative"} style={{ "minWidth": "300px" }}>
                <input type={"text"} onChange={handleSearch} value={search} className={"form-control pe-5"} placeholder={"Search packages"} />
                <i className={"bx bx-search text-nav fs-lg position-absolute top-50 end-0 translate-middle-y me-3"}></i>
              </div>
            </div>
          </div>


          {/* Packages grid */}
          <div className={"row row-cols-1 row-cols-sm-2 row-cols-lg-3 gx-3 gx-md-4 mt-n2 mt-sm-0"}>
            {visiblePackages.map((item) => (
              <div className={"d-block col pb-1 pb-lg-3 mb-4"} key={item.no} data-bs-toggle="modal" data-bs-target={"#" + item.no} style={{ cursor: "pointer" }}>
                <article className={"card h-100 border-0 shadow-sm"}>
                  <div className={"position-relative"}>
                    <img src={"/assets/img/vibe/tickets/" + item.image + ".webp"} className={"card-img-top"} alt={item.name} />
                  </div>
                  <div className={"card-body pb-3"}>
                    <h3 className={"h5 mb-2"}>
                      <a href={"/packages"}>{item.name}</a>
                    </h3>
                    <p className={"fs-sm mb-2"}>{item.includes}</p>
                    <p className={"fs-sm text-muted mb-2"}>{item.value}</p>
                    <p className={"fs-lg fw-semibold text-primary mb-0"}>${item.price}</p>
                  </div>
                  <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                    <div className={"d-flex align-items-center me-4"}>
                      <i className={"bx bx-time fs-xl me-1"}></i>
                      {item.term}
                    </div>
                    <div className={"d-flex align-items-center"}>
                      <i className={"bx bx-purchase-tag fs-xl me-1"}></i>
                      {item.per}
                    </div>
                  </div>
                </article>

              </div>
            ))}

          </div>

          {visiblePackages.map((item) => (
            <Modal id={item.no.toString()} title={item.name} body={item.description} header={item.includes} value={item.value} price={item.price} image={item.image} />
          ))}

          {/* Pagination: Basic example */}
          {numberOfPages > 1 ? (
            <nav className={"mb-5"} aria-label={"Page navigation example"}>
              <ul className={"pagination justify-content-center"}>
                {pageButton}
              </ul>
            </nav>
          ) : null}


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
