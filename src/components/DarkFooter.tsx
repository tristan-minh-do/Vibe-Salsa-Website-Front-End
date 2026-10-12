import type { JSX } from 'react'

/** Dark variant of HomeNavbar for pages with dark heroes. */
export default function DarkFooter(): JSX.Element {
  return (
    <footer className={"footer py-5"}>
      <div className={"container text-center pt-2 pt-sm-3"}>
        <div className={"navbar-brand font-mumford d-inline-block text-dark p-0 me-0 mb-4 pb-md-2"}>
          <img src={"/assets/img/logo.svg"} width={47} alt={"Vibe Salsa"} />
          Vibe Salsa
        </div>
        <ul className={"nav align-items-center justify-content-center mb-4 pb-1 pb-md-3"}>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"/"} className={"nav-link"}>Home</a>
          </li>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"/services"} className={"nav-link"}>Services</a>
          </li>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"/packages"} className={"nav-link"}>Packages</a>
          </li>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"/prices"} className={"nav-link"}>Prices</a>
          </li>
        </ul>
        <div className={"d-inline-block mt-n3 ms-n3 pb-2 pb-md-3 mb-4 mb-lg-5"}>
          <a href={"https://www.facebook.com/vibeSalsa"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook mt-3 ms-3"} aria-label={"Facebook"}>
            <i className={"bx bxl-facebook-square"}></i>
          </a>
          <a href={"https://www.instagram.com/vibesalsa"} target="_blank" className={"btn btn-icon btn-secondary btn-instagram mt-3 ms-3"} aria-label={"Instagram"}>
            <i className={"bx bxl-instagram"}></i>
          </a>
          <a href={"https://www.youtube.com"} className={"btn btn-icon btn-secondary btn-youtube mt-3 ms-3"} aria-label={"YouTube"}>
            <i className={"bx bxl-youtube"}></i>
          </a>
        </div>
        <p className={"mb-0 mx-auto fs-sm text-muted"} style={{ "maxWidth": "53.5rem" }}>© All rights reserved. Made by <a className={"nav-link d-inline-block p-0"} href={"#"} rel={"noopener"}>DesigNet.Work</a></p>
      </div>
    </footer>
  )
}