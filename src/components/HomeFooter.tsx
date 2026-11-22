import type { JSX } from 'react'

/** Homepage header extracted from HomePage. */
export default function HomeFooter(): JSX.Element {
    return (
        <footer className={"footer bg-secondary pt-5 pb-4 pb-lg-5"}>
            <div className={"container pt-lg-4"}>
                <div className={"row pb-5"}>
                    <div className={"col-lg-4 col-md-6"}>
                        <div className={"navbar-brand text-dark p-0 me-0 mb-3 mb-lg-4 font-mumford"}>
                            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
                            Vibe Salsa
                        </div>
                        <p className={"fs-sm pb-lg-3 mb-4"}>Ottawa’s home for salsa and bachata instruction, partner connection, and nights filled with rhythm, movement, and memorable dances.</p>

                    </div>
                    <div className={"col-xl-6 col-lg-7 col-md-5 offset-xl-2 offset-md-1 pt-4 pt-md-1 pt-lg-0"}>
                        <div id={"footer-links"} className={"row"}>
                            <div className={"col-lg-4"}>
                                <h6 className={"mb-2"}>
                                    <a href={"#useful-links"} className={"d-block text-dark dropdown-toggle d-lg-none py-2"} data-bs-toggle={"collapse"}>Useful Links</a>
                                </h6>
                                <div id={"useful-links"} className={"collapse d-lg-block"} data-bs-parent={"#footer-links"}>
                                    <ul className={"nav flex-column pb-lg-1 mb-lg-3"}>
                                        <li className={"nav-item"}><a href={"/"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Home</a></li>
                                        <li className={"nav-item"}><a href={"/about"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About</a></li>
                                        <li className={"nav-item"}><a href={"/services"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Services</a></li>
                                        <li className={"nav-item"}><a href={"/packages"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Packages</a></li>
                                    </ul>
                                </div>
                            </div>
                            <div className={"col-xl-4 col-lg-3"}>
                                <h6 className={"mb-2"}>
                                    <a href={"#social-links"} className={"d-block text-dark dropdown-toggle d-lg-none py-2"} data-bs-toggle={"collapse"}>Socials</a>
                                </h6>
                                <div id={"social-links"} className={"collapse d-lg-block"} data-bs-parent={"#footer-links"}>
                                    <ul className={"nav flex-column mb-2 mb-lg-0"}>
                                        <li className={"nav-item"}><a target={"_blank"} href={"https://www.facebook.com/vibeSalsa"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Facebook</a></li>
                                        <li className={"nav-item"}><a target={"_blank"} href={"https://www.instagram.com/vibesalsa/"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Instagram</a></li>
                                    </ul>
                                </div>
                            </div>
                            <div className={"col-xl-4 col-lg-3 pt-2 pt-lg-0"}>
                                <h6 className={"mb-2"}>
                                    <a href={"#contact-us"} className={"d-block text-dark dropdown-toggle d-lg-none py-2"} data-bs-toggle={"collapse"}>Contact Us</a>
                                </h6>
                                <div id={"contact-us"} className={"collapse d-lg-block"} data-bs-parent={"#footer-links"}>
                                    <ul className={"nav flex-column mb-2 mb-lg-0"}>
                                        <li className={"nav-item"}><a href={"mailto:email@example.com"} className={"fw-medium text-decoration-none"}>vibesalsa@gmail.com</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <p className={"nav d-block fs-xs text-center text-md-start pb-2 pb-lg-0 mb-0"}>
                    © All rights reserved. Made by{' '}
                    <a className={"nav-link d-inline-block p-0"} href={"https://www.phase1ottawa.com"} target={"_blank"} rel={"noopener"}>DesigNet.Work</a>
                </p>
            </div>
        </footer>
    )
}
