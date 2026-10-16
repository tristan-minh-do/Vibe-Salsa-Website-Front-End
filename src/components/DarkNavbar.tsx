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
                <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>About</a>
                <div className={"dropdown-menu dropdown-menu-dark"}>
                  <div className={"d-lg-flex pt-lg-3"}>
                    <div className={"mega-dropdown-column"}>
                      <h6 className={"text-light px-3 mb-2"}>About</h6>
                      <ul className={"list-unstyled mb-3"}>
                        <li><a href={"/about#story"} className={"dropdown-item py-1"}>the Story</a></li>
                        <li><a href={"/about#dance"} className={"dropdown-item py-1"}>the Dance</a></li>
                        <li><a href={"/about#team"} className={"dropdown-item py-1"}>the Team</a></li>
                        <li><a href={"/prices"} className={"dropdown-item py-1"}>the Location</a></li>
                      </ul>
                      <h6 className={"text-light px-3 mb-2"}>Services</h6>
                      <ul className={"list-unstyled mb-3"}>
                        <li><a href={"/services#classes"} className={"dropdown-item py-1"}>Classes & Socials</a></li>
                        <li><a href={"/services#social"} className={"dropdown-item py-1"}>Private Lessons</a></li>
                        <li><a href={"/events"} className={"dropdown-item py-1"}>Special Events</a></li>
                      </ul>
                    </div>
                    <div className={"mega-dropdown-column"}>
                      <h6 className={"text-light px-3 mb-2"}>Packages</h6>
                      <ul className={"list-unstyled mb-3"}>
                        <li><a href={"/packages#dropins"} className={"dropdown-item py-1"}>Drop-Ins</a></li>
                        <li><a href={"/packages#flex"} className={"dropdown-item py-1"}>Flex Passes</a></li>
                        <li><a href={"/packages#sessions"} className={"dropdown-item py-1"}>Session Passes</a></li>
                        <li><a href={"/packages#academy"} className={"dropdown-item py-1"}>Vibe Academy</a></li>
                      </ul>
                      <h6 className={"text-light px-3 mb-2"}>Shop</h6>
                      <ul className={"list-unstyled mb-3"}>
                        <li><a href={"/shop"} className={"dropdown-item py-1"}>Browse</a></li>
                        <li><a href={"/shop"} className={"dropdown-item py-1"}>Cart</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
              <li className={"nav-item dropdown"}>
                <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Account</a>
                <ul className={"dropdown-menu dropdown-menu-dark"}>
                  <li><a href={"/profile"} className={"dropdown-item"}>Profile</a></li>
                  <li><a href={"/settings"} className={"dropdown-item"}>Settings</a></li>
                  <li><a href={"/purchases"} className={"dropdown-item"}>Purchases</a></li>
                  <li><a href={"/account-events"} className={"dropdown-item"}>Events</a></li>
                  <li><a href={"/signin"} className={"dropdown-item"}>Sign In</a></li>
                </ul>
              </li>
              <li className={"nav-item dropdown"}>
                <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"} aria-current={"page"}>Calendar</a>
                <div className={"dropdown-menu dropdown-menu-dark p-0"}>
                  <div className={"d-lg-flex"}>
                    <div className={"mega-dropdown-column d-flex justify-content-center align-items-center rounded-3 rounded-end-0 px-0"} style={{ "margin": "-1px", "backgroundColor": "#f3f6ff" }}>
                      <img src={"/assets/img/landings.jpg"} alt={"Landings"} className="rounded-3" />
                    </div>
                    <div className={"mega-dropdown-column pt-lg-3 pb-lg-4"} style={{ "--si-mega-dropdown-column-width": "15rem" } as CSSProperties}>
                      <ul className={"list-unstyled mb-0"}>
                        <li><a href={"/calendar"} className={"dropdown-item"}>General Calendar</a></li>
                        <li><a href={"/events"} className={"dropdown-item"}>Upcoming Events</a></li>
                        <li><a href={"/calendar#session"} className={"dropdown-item"}>Session Schedule</a></li>
                      </ul>
                    </div>

                  </div>
                </div>
              </li>
              <li className={"nav-item"}>
                <a href={"/contact"} className={"nav-link"}>Contact</a>
              </li>
            </ul>
          </div>
          <div className={"offcanvas-header border-top border-light"}>
            <a href={"/login"} className={"btn btn-primary w-100"} target={"_blank"} rel={"noopener"}>
              <i className={"bx bx-user fs-4 lh-1 me-1"}></i>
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
        <a href={"/login"} className={"btn btn-primary btn-sm fs-sm rounded d-none d-lg-inline-flex"} target={"_blank"} rel={"noopener"}>
          <i className={"bx bx-user fs-5 lh-1 me-1"}></i>
          Cart
        </a>
      </div>
    </header>
  )
}
