import { type JSX} from 'react'
import { useLocation } from 'react-router-dom'
import { useCart } from '../hooks/cartContext.ts'

type HomeNavbarProps = {
  type: string;
};

/** Homepage header extracted from HomePage. */
export default function HomeNavbar(props: HomeNavbarProps): JSX.Element {
  const location = useLocation()
  var currentPath = location.pathname
  
  const { items } = useCart()
  

  return (
    <header className={"header navbar navbar-expand-lg navbar-sticky shadow-secondary shadow-sm" + (props.type === "relative" ? "position-relative" : "position-absolute")}>
      <div className={"container px-3"}>
        <a href={"/"} className={"navbar-brand pe-3 font-mumford"}>
          <img src={"/assets/img/logo.svg"} width={47} alt={"Vibe Salsa"} />
          Vibe Salsa
        </a>
        <div id={"navbarNav"} className={"offcanvas offcanvas-end"}>
          <div className={"offcanvas-header border-bottom"}>
            <h5 className={"offcanvas-title"}>Navigation</h5>
            <button type={"button"} className={"btn-close"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
          </div>
          <div className={"offcanvas-body"}>
            <ul className={"navbar-nav me-auto mb-2 mb-lg-0"}>
              <li className={"nav-item dropdown"}>
                <a href={"/about"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>About</a>
                <ul className={"dropdown-menu"}>
                  <li><a href={currentPath=="/about"? "#story" : "/about#story"} className={"dropdown-item"}>the Story</a></li>
                  <li><a href={currentPath=="/about"? "#dance" : "/about#dance"} className={"dropdown-item"}>the Dance</a></li>
                  <li><a href={currentPath=="/about"? "#team" : "/about#team"} className={"dropdown-item"}>the Team</a></li>
                  <li><a href={currentPath=="/about"? "#location" : "/about#location"} className={"dropdown-item"}>the Location</a></li>
                </ul>
              </li>
              <li className={"nav-item dropdown"}>
                <a href={"/services"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"} aria-current={"page"}>Services</a>
                      <ul className={"dropdown-menu"}>
                        <li><a href={currentPath=="/services"? "#classes" : "/services#classes"} className={"dropdown-item"}>Dance Classes</a></li>
                        <li><a href={currentPath=="/services"? "#socials" : "/services#socials"} className={"dropdown-item"}>Party Socials</a></li>
                        <li><a href={currentPath=="/services"? "#privates" : "/services#privates"} className={"dropdown-item"}>Private Lessons</a></li>
                        <li><a href={currentPath=="/services"? "#academy" : "/services#academy"} className={"dropdown-item"}>Vibe Academy</a></li>
                        <li><a href={currentPath=="/services"? "#special-events" : "/services#special-events"} className={"dropdown-item"}>Special Events</a></li>
                      </ul>
              </li>
              <li className={"nav-item dropdown"}>
                <a href={"/packages"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Packages</a>
                <ul className={"dropdown-menu"}>
                  <li><a href={currentPath=="/packages"? "#comparison" : "/packages#comparison"} className={"dropdown-item"}>Drop-Ins</a></li>
                  <li><a href={currentPath=="/packages"? "#packages" : "/packages#packages"} className={"dropdown-item"}>By Classes</a></li>
                  <li><a href={currentPath=="/packages"? "#prices" : "/packages#prices"} className={"dropdown-item"}>By Prices</a></li>
                </ul>
              </li>
              <li className={"nav-item"}>
                <a href={"/contact"} className={"nav-link"}>Contact</a>
              </li>
            </ul>
          </div>
          <div className={"offcanvas-header border-top"}>
            <a href={currentPath==="/shop" ? "/checkout" : "/shop"} className={"btn btn-primary w-100"} target={currentPath==="/shop" || currentPath === "/checkout" ? "" : "/blank"} rel={"noopener"}>
              <i className={"bx bx-cart fs-4 lh-1 me-1"}></i>
              {currentPath==="/shop" ? "Cart" : "Shop"}
              {items.length > 0 ? (<span className="badge rounded-pill bg-light ms-2">{items.reduce((total, item) => {return total + item.quantity},0)}</span> ): ""}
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
        <a href={currentPath==="/shop" ? "/checkout" : "/shop"} className={"btn btn-primary btn-sm fs-sm rounded d-none d-lg-inline-flex"} target={currentPath==="/shop" || currentPath === "/checkout" ? "" : "/blank"} rel={"noopener"}>
          <i className={"bx bx-cart fs-5 lh-1 me-1"}></i>
          {currentPath==="/shop" ? "Cart" : "Shop"}
          {items.length > 0 ? (<span className="badge rounded-pill bg-light ms-2">{items.reduce((total, item) => {return total + item.quantity},0)}</span> ): ""}
        </a>
      </div>
    </header>
  )
}
