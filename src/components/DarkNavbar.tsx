import type { CSSProperties, JSX } from 'react'

type DarkNavbarProps = {
  type: string;
}; 

/** Dark variant of HomeNavbar for pages with dark heroes. */
export default function DarkNavbar(props: DarkNavbarProps): JSX.Element {
  return (
    <header className={"header navbar navbar-expand-lg navbar-dark bg-dark navbar-sticky " + (props.type === "relative" ? "position-relative" : "position-absolute")}>
      <div className={"container px-3"}>
        <a href={"/"} className={"navbar-brand pe-3 font-mumford"}>
          <img src={"/assets/img/logo.svg"} width={47} alt={"Vibe Salsa"} />
          Vibe Salsa
        </a>
        <div id={"navbarNav"} className={"offcanvas offcanvas-end bg-dark"}>
          <div className={"offcanvas-header border-bottom border-light"}>
            <h5 className={"offcanvas-title text-white"}>Navigation</h5>
            <button type={"button"} className={"btn-close btn-close-white"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
          </div>
          <div className={"offcanvas-body"}>
            <ul className={"navbar-nav me-auto mb-2 mb-lg-0"}>
              <li className={"nav-item dropdown"}>
                <a href={"/about"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>About</a>
                <ul className={"dropdown-menu dropdown-menu-dark"}>
                  <li><a href={"/about#story"} className={"dropdown-item"}>the Story</a></li>
                  <li><a href={"/about#dance"} className={"dropdown-item"}>the Dance</a></li>
                  <li><a href={"/about#team"} className={"dropdown-item"}>the Team</a></li>
                  <li><a href={"/about#location"} className={"dropdown-item"}>the Location</a></li>
                </ul>
              </li>
              <li className={"nav-item dropdown"}>
                <a href={"/services"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"} aria-current={"page"}>Services</a>
                <div className={"dropdown-menu dropdown-menu-dark p-0"}>
                  <div className={"d-lg-flex"}>
                    <div className={"mega-dropdown-column d-lg-flex d-none justify-content-center align-items-center rounded-3 rounded-end-0 px-0"} style={{ "margin": "-1px", "backgroundColor": "#f3f6ff" }}>
                      <img src={"/assets/img/landings.jpg"} alt={"Landings"} className="rounded-3" />
                    </div>
                    <div className={"mega-dropdown-column pt-lg-3 pb-lg-4"} style={{ "--si-mega-dropdown-column-width": "15rem" } as CSSProperties}>
                      <ul className={"list-unstyled mb-0"}>
                        <li><a href={"/services#classes"} className={"dropdown-item"}>Dance Classes</a></li>
                        <li><a href={"/services#socials"} className={"dropdown-item"}>Party Socials</a></li>
                        <li><a href={"/services#privates"} className={"dropdown-item"}>Private Lessons</a></li>
                        <li><a href={"/services#academy"} className={"dropdown-item"}>Vibe Academy</a></li>
                        <li><a href={"/services#special-events"} className={"dropdown-item"}>Special Events</a></li>
                      </ul>
                    </div>

                  </div>
                </div>
              </li>
              <li className={"nav-item dropdown"}>
                <a href={"/packages"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Packages</a>
                <ul className={"dropdown-menu dropdown-menu-dark"}>
                  <li><a href={"/packages#comparisons"} className={"dropdown-item"}>Drop-Ins</a></li>
                  <li><a href={"/packages#packages"} className={"dropdown-item"}>By Classes</a></li>
                  <li><a href={"/packages#prices"} className={"dropdown-item"}>By Prices</a></li>
                </ul>
              </li>
              <li className={"nav-item"}>
                <a href={"/contact"} className={"nav-link"}>Contact</a>
              </li>
            </ul>
          </div>
          <div className={"offcanvas-header border-top border-light"}>
            <a href={"/shop"} className={"btn btn-primary w-100"} target={"_blank"} rel={"noopener"}>
              <i className={"bx bx-cart fs-4 lh-1 me-1"}></i>
              Cart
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
        <a href={"/shop"} className={"btn btn-primary btn-sm fs-sm rounded d-none d-lg-inline-flex"} target={"_blank"} rel={"noopener"}>
          <i className={"bx bx-cart fs-5 lh-1 me-1"}></i>
          Shop
        </a>
      </div>
    </header>
  )
}
