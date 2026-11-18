import { useRef, type CSSProperties, type JSX, useEffect } from 'react'
import { DarkNavbar, HomeFooter } from '../components/index'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/about-v3.html. Original HTML was not modified. */
export default function AboutPage(): JSX.Element {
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
      <DarkNavbar type="absolute" />


      {/* Page wrapper for sticky footer */}
      {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
      <main className={"page-wrapper"}>


        {/* Hero */}
        <section className={"position-relative pt-5 mb-5"} id="story" style={{ "backgroundColor": "#151515" }} >
          <span className={"d-dark-mode-none d-block position-absolute start-0 bottom-0 w-100 bg-white"} style={{ "height": "19.875vw" }}></span>
          <span className={"d-dark-mode-block d-none position-absolute start-0 bottom-0 w-100 bg-light"} style={{ "height": "19.875vw" }}></span>
          <div className={"container position-relative zindex-2 pt-5"} data-bs-theme={"dark"}>

            {/* Breadcrumb */}
            <nav className={"pt-lg-4"} aria-label={"breadcrumb"}>
              <ol className={"breadcrumb mb-0"}>
                <li className={"breadcrumb-item"}>
                  <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
                </li>
                <li className={"breadcrumb-item active"} aria-current={"page"}>About</li>
              </ol>
            </nav>

            {/* Page title */}
            <div className={"mt-4 mb-lg-5 mb-4 py-3"}>
              <h1 className={"display-4 mb-0"}>We are Vibe</h1>
            </div>

            {/* Gallery */}
            <div className={"row g-md-4 g-3"}>
              <div className={"col-md-6"}>
                <img src={"/assets/img/vibe/IMG_5603_resized.webp"} alt={"Hero image"} className={"rounded-3"} />
              </div>
              <div className={"col-md-3 col-6 d-md-block d-none mt-5 pt-3 pt-xl-4"}>
                <img src={"/assets/img/vibe/IMG_5519_resized.webp"} alt={"Hero image"} className={"rounded-3"} />
              </div>
              <div className={"col-md-3 col-6 d-md-block d-none"}>
                <img src={"/assets/img/vibe/IMG_5282_resized.webp"} alt={"Hero image"} className={"rounded-3"} />
              </div>
            </div>
          </div>
        </section>


        {/* Story */}
        <section className={"container mb-5 pb-3 pt-3"}>
          <div className={"mt-4 py-2 pb-sm-3 pb-md-4 pb-lg-5 mx-auto text-center"} style={{ "maxWidth": "46.625rem" }}>
            <h2 className={"h1 mb-4"}>In 2022 we changed the game</h2>
            <p className={"mb-4"}>Vibe Salsa started with a genuine desire to foster a fun and safe environment where a community of Latin dance lovers can learn and grow. Ater many phases and growth periods, we now host the largest salsa events multiple times a week, every week.</p>
          </div>

          {/* Steps */}
          <div className={"steps steps-center steps-sm steps-horizontal-lg"} style={{ "--si-steps-number-size-sm": "1.5rem", "--si-steps-number-inner-size-sm": "1rem", "--si-steps-number-bg": "rgba(241, 123, 99, 0.2)", "--si-steps-number-inner-bg": "#c4301f" } as CSSProperties}>

            {/* Step */}
            <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
              <div className={"step-number"}><div className={"step-number-inner"}></div></div>
              <div className={"step-body"}>
                <h3 className={"mb-3"}>2022</h3>
                <p className={"mb-0"}>James starts Vibe Salsa at Amigos Bar with a small, trusted team of exceptional dancers to teach every Tuesday.</p>
              </div>
            </div>

            {/* Step */}
            <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
              <div className={"step-number"}><div className={"step-number-inner"}></div></div>
              <div className={"step-body"}>
                <h3 className={"mb-3"}>2023</h3>
                <p className={"mb-0"}>Heavy networking, advertising, and in-person word of mouth steadily helps us grow as we keep our classes solid. </p>
              </div>
            </div>

            {/* Step */}
            <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
              <div className={"step-number"}><div className={"step-number-inner"}></div></div>
              <div className={"step-body"}>
                <h3 className={"mb-3"}>2024</h3>
                <p className={"mb-0"}>As Vibe grows, the staff increases with new roles and jobs to accomodate. Classes are now divided into 3 levels of experience.</p>
              </div>
            </div>

            {/* Step */}
            <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
              <div className={"step-number"}><div className={"step-number-inner"}></div></div>
              <div className={"step-body"}>
                <h3 className={"mb-3"}>2025</h3>
                <p className={"mb-0"}>Vibe Salsa expands to two locations, bringing the same class format and energy on Thursdays at our location downtown.</p>
              </div>
            </div>

            {/* Step */}
            <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
              <div className={"step-number"}><div className={"step-number-inner"}></div></div>
              <div className={"step-body"}>
                <h3 className={"mb-3"}>2026</h3>
                <p className={"mb-0"}>Now well established, Vibe hosts galas, Vibe Bachata, and Vibe Academy, with Wednesday classes on the horizon.</p>
              </div>
            </div>
          </div>
        </section>


        {/* Industries */}
        <section className={"container pt-2 pt-lg-5 pb-5"} id="dance">
          <h2 className={"h1 text-center pb-3 pb-lg-4"}>Latin Dances</h2>

          {/* Nav tabs */}
          <ul className={"nav nav-tabs flex-nowrap justify-content-lg-center overflow-auto pb-2 mb-3 mb-lg-4"} role={"tablist"}>
            <li className={"nav-item"} role={"presentation"}>
              <button className={"nav-link text-nowrap active"} id={"salsa-tab"} data-bs-toggle={"tab"} data-bs-target={"#salsa"} type={"button"} role={"tab"} aria-controls={"education"} aria-selected={"true"}>
                <img src={"/assets/img/vibe/icons/about/dance/salsa.webp"} className={"d-block opacity-60 me-2 d-dark-mode-none"} width={20} alt={"Image"} />
                <img src={"/assets/img/vibe/icons/about/dance/salsa-dark.webp"} className={"d-none opacity-60 me-2 d-dark-mode-block"} width={20} alt={"Image"} />
                Salsa
              </button>
            </li>
            <li className={"nav-item"} role={"presentation"}>
              <button className={"nav-link text-nowrap"} id={"bachata-tab"} data-bs-toggle={"tab"} data-bs-target={"#bachata"} type={"button"} role={"tab"} aria-controls={"bachata"} aria-selected={"false"}>
                <img src={"/assets/img/vibe/icons/about/dance/bachata.webp"} className={"d-block opacity-60 me-2 d-dark-mode-none"} width={20} alt={"Image"} />
                <img src={"/assets/img/vibe/icons/about/dance/bachata-dark.webp"} className={"d-none opacity-60 me-2 d-dark-mode-block"} width={20} alt={"Image"} />
                Bachata
              </button>
            </li>
            <li className={"nav-item"} role={"presentation"}>
              <button className={"nav-link text-nowrap"} id={"kizomba-tab"} data-bs-toggle={"tab"} data-bs-target={"#kizomba"} type={"button"} role={"tab"} aria-controls={"kizomba"} aria-selected={"false"}>
                <img src={"/assets/img/vibe/icons/about/dance/kizomba.webp"} className={"d-block opacity-60 me-2 d-dark-mode-none"} width={20} alt={"Image"} />
                <img src={"/assets/img/vibe/icons/about/dance/kizomba-dark.webp"} className={"d-none opacity-60 me-2 d-dark-mode-block"} width={20} alt={"Image"} />
                Kizomba
              </button>
            </li>
            <li className={"nav-item"} role={"presentation"}>
              <button className={"nav-link text-nowrap"} id={"zouk-tab"} data-bs-toggle={"tab"} data-bs-target={"#zouk"} type={"button"} role={"tab"} aria-controls={"zouk"} aria-selected={"false"}>
                <img src={"/assets/img/vibe/icons/about/dance/zouk.webp"} className={"d-block opacity-60 me-2 d-dark-mode-none"} width={20} alt={"Image"} />
                <img src={"/assets/img/vibe/icons/about/dance/zouk-dark.webp"} className={"d-none opacity-60 me-2 d-dark-mode-block"} width={20} alt={"Image"} />
                Zouk
              </button>
            </li>
            <li className={"nav-item"} role={"presentation"}>
              <button className={"nav-link text-nowrap"} id={"merengue-tab"} data-bs-toggle={"tab"} data-bs-target={"#merengue"} type={"button"} role={"tab"} aria-controls={"merengue"} aria-selected={"false"}>
                <img src={"/assets/img/vibe/icons/about/dance/merengue.webp"} className={"d-block opacity-60 me-2 d-dark-mode-none"} width={20} alt={"Image"} />
                <img src={"/assets/img/vibe/icons/about/dance/merengue-dark.webp"} className={"d-none opacity-60 me-2 d-dark-mode-block"} width={20} alt={"Image"} />
                Merengue
              </button>
            </li>
            <li className={"nav-item"} role={"presentation"}>
              <button className={"nav-link text-nowrap"} id={"cha-cha-tab"} data-bs-toggle={"tab"} data-bs-target={"#cha-cha"} type={"button"} role={"tab"} aria-controls={"cha-cha"} aria-selected={"false"}>
                <img src={"/assets/img/vibe/icons/about/dance/chacha.webp"} className={"d-block opacity-60 me-2 d-dark-mode-none"} width={20} alt={"Image"} />
                <img src={"/assets/img/vibe/icons/about/dance/chacha-dark.webp"} className={"d-none opacity-60 me-2 d-dark-mode-block"} width={20} alt={"Image"} />
                Cha-Cha
              </button>
            </li>
            <li className={"nav-item"} role={"presentation"}>
              <button className={"nav-link text-nowrap"} id={"rumba-tab"} data-bs-toggle={"tab"} data-bs-target={"#rumba"} type={"button"} role={"tab"} aria-controls={"rumba"} aria-selected={"false"}>
                <img src={"/assets/img/vibe/icons/about/dance/rumba.webp"} className={"d-block opacity-60 me-2 d-dark-mode-none"} width={20} alt={"Image"} />
                <img src={"/assets/img/vibe/icons/about/dance/rumba-dark.webp"} className={"d-none opacity-60 me-2 d-dark-mode-block"} width={20} alt={"Image"} />
                Rumba
              </button>
            </li>
          </ul>

          {/* Tab panes */}
          <div className={"tab-content bg-secondary rounded-3 py-4"}>

            {/* Salsa */}
            <div className={"tab-pane fade show active"} id={"salsa"} role={"tabpanel"} aria-labelledby={"salsa-tab"}>
              <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
                <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                  <h3 className={"mb-lg-4"}>Salsa</h3>
                  <p>Salsa is a lively social dance full of rhythm, personality, and playful connection. With an approachable basic step, it welcomes beginners to find their rhythm, build confidence, and enjoy spontaneous moments with a partner on the dance floor.</p>
                </div>
                <div className={"col-lg-6 col-md-7 mt-2 mb-3 mt-md-3"}>
                  <img src={"/assets/img/vibe/icons/about/dance/salsa-pic-final.webp"} className={"d-block rounded-3 my-lg-2 mx-auto me-md-0"} width={564} alt={"Image"} />
                </div>
              </div>
            </div>

            {/* Bachata */}
            <div className={"tab-pane fade"} id={"bachata"} role={"tabpanel"} aria-labelledby={"bachata-tab"}>
              <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
                <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                  <h3 className={"mb-lg-4"}>Bachata</h3>
                  <p>Bachata is a sensual partner dance from the Dominican Republic, known for its close connection, flowing hip movements, and romantic music. The basic rhythm follows three steps and a tap, with room for playful footwork and smooth body movement.</p>
                </div>
                <div className={"col-lg-6 col-md-7 mt-2 mb-3 mt-md-3"}>
                  <img src={"/assets/img/vibe/icons/about/dance/bachata-pic-final.webp"} className={"d-block rounded-3 my-lg-2 mx-auto me-md-0"} width={564} alt={"Image"} />
                </div>
              </div>
            </div>

            {/* Kizomba */}
            <div className={"tab-pane fade"} id={"kizomba"} role={"tabpanel"} aria-labelledby={"kizomba-tab"}>
              <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
                <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                  <h3 className={"mb-lg-4"}>Kizomba</h3>
                  <p>Kizomba is characterized by an unhurried pace, grounded steps, and a close embrace. Subtle shifts in weight guide walking patterns, pivots, and measured hip motion, with an emphasis on musicality and communication between partners.</p>
                </div>
                <div className={"col-lg-6 col-md-7 mt-2 mb-3 mt-md-3"}>
                  <img src={"/assets/img/vibe/icons/about/dance/kizomba-pic-final.webp"} className={"d-block rounded-3 my-lg-2 mx-auto me-md-0"} width={564} alt={"Image"} />
                </div>
              </div>
            </div>

            {/* Zouk */}
            <div className={"tab-pane fade"} id={"zouk"} role={"tabpanel"} aria-labelledby={"zouk-tab"}>
              <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
                <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                  <h3 className={"mb-lg-4"}>Zouk</h3>
                  <p>Brazilian Zouk is recognized for its sweeping turns, flowing body waves, and expressive upper-body movements. Partners weave through circular patterns, alternating between expansive motion and softer pauses, adapting to different music.</p>
                </div>
                <div className={"col-lg-6 col-md-7 mt-2 mb-3 mt-md-3"}>
                  <img src={"/assets/img/vibe/icons/about/dance/zouk-pic-final.webp"} className={"d-block rounded-3 my-lg-2 mx-auto me-md-0"} width={564} alt={"Image"} />
                </div>
              </div>
            </div>

            {/* Merengue */}
            <div className={"tab-pane fade"} id={"merengue"} role={"tabpanel"} aria-labelledby={"merengue-tab"}>
              <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
                <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                  <h3 className={"mb-lg-4"}>Merengue</h3>
                  <p>Merengue keeps things simple with a marching step on every beat, natural hip action, and easy turns. Repeating patterns make it easy for beginners, building balance and coordination without the pressure of memorizing complicated sequences.</p>
                </div>
                <div className={"col-lg-6 col-md-7 mt-2 mb-3 mt-md-3"}>
                  <img src={"/assets/img/vibe/icons/about/dance/merengue-pic-final.webp"} className={"d-block rounded-3 my-lg-2 mx-auto me-md-0"} width={564} alt={"Image"} />
                </div>
              </div>
            </div>

            {/* Cha-Cha */}
            <div className={"tab-pane fade"} id={"cha-cha"} role={"tabpanel"} aria-labelledby={"cha-cha-tab"}>
              <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
                <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                  <h3 className={"mb-lg-4"}>Cha-Cha</h3>
                  <p>Cha-cha is a Cuban dance distinguished by its unmistakable “cha-cha-cha” rhythm. Crisp footwork, quick weight changes, and sharp accents give it a cheeky character, while compact steps and timing keep dancers closely matched to the beat.</p>
                </div>
                <div className={"col-lg-6 col-md-7 mt-2 mb-3 mt-md-3"}>
                  <img src={"/assets/img/vibe/icons/about/dance/chacha-pic-final.webp"} className={"d-block rounded-3 my-lg-2 mx-auto me-md-0"} width={564} alt={"Image"} />
                </div>
              </div>
            </div>

            {/* Rumba */}
            <div className={"tab-pane fade"} id={"rumba"} role={"tabpanel"} aria-labelledby={"rumba-tab"}>
              <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
                <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                  <h3 className={"mb-lg-4"}>Rumba</h3>
                  <p>Ballroom rumba is a slow, expressive dance with Cuban roots, marked by deliberate steps and pronounced hip action. Controlled weight transfers and subtle gestures give it a romantic, graceful character attuned to the timing that goes "slow, quick, quick".</p>
                </div>
                <div className={"col-lg-6 col-md-7 mt-2 mb-3 mt-md-3"}>
                  <img src={"/assets/img/vibe/icons/about/dance/rumba-pic-final.webp"} className={"d-block rounded-3 my-lg-2 mx-auto me-md-0"} width={564} alt={"Image"} />
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Team */}
        <section className={"container mb-5 pt-md-3 pt-lg-4 pt-xl-5"} id="team">
          <div className={"d-md-flex align-items-center justify-content-between text-md-start text-center pt-1 pt-sm-3 pt-md-4 mb-5"}>
            <h2 className={"h1 mb-md-0"}>Our talented team</h2>
          </div>

          {/* Team grid */}
          <div className={"row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 pb-lg-2 pb-xl-3"}>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_3121_resized.webp"} className={"rounded-3"} alt={"James Splinter"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/master.james.splinter"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/james_splinter/"} target="_blank" className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>James Splinter</h3>
                  <p className={"fs-sm mb-0"}>Founder - Owner</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_3078_resized.webp"} className={"rounded-3"} alt={"Nohémie Rémy"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/nohemie.re"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/mimzremy/"} target="_blank" className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Nohémie Rémy</h3>
                  <p className={"fs-sm mb-0"}>Founder - Instructor</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_5708_resized.webp"} className={"rounded-3"} alt={"Lauren Fortier"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/lauren.fortier.3"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/lfortch/"} target="_blank" className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Lauren Fortier</h3>
                  <p className={"fs-sm mb-0"}>Founder - Instructor</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_3003_resized.webp"} className={"rounded-3"} alt={"John Gonzalez"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/john.gonzalez.3152130"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/john_ngr/"} target="_blank" className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>John Gonzalez</h3>
                  <p className={"fs-sm mb-0"}>Founder - Instructor</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_6250_resized.webp"} className={"rounded-3"} alt={"Aletta Maslova"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/aletta.maslova"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/alettamaslova/"} target="_blank" className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Aletta Maslova</h3>
                  <p className={"fs-sm mb-0"}>Professional Dancer - Instructor</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_6244_resized.webp"} className={"rounded-3"} alt={"Barbara Bondariuk"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/barbara.bondaruk.5"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/bondarukbarbara/"} target="_blank" className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Barbara Bondariuk</h3>
                  <p className={"fs-sm mb-0"}>Professional Dancer - Instructor</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_6265_resized.webp"} className={"rounded-3"} alt={"Emilie Moreau"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/emilie.moreau.850818"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/emilie.moreau_/"} target="_blank" className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Emilie Moreau</h3>
                  <p className={"fs-sm mb-0"}>Intermediate Instructor</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_2530_resized.webp"} className={"rounded-3"} alt={"Tito Orunesajo"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/oboluwatito"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/shajo_x/"} target="_blank" className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Tito Orunesajo</h3>
                  <p className={"fs-sm mb-0"}>Intermediate Instructor</p>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Stats + Partners */}
        <section className={"bg-secondary mb-5"} id="partners">
          <div className={"container pt-5"}>
            <div className={"row align-items-center gy-5 pt-2 pt-sm-3 pt-md-4"}>
              <div className={"col-lg-5 text-lg-start text-center"}>
                <h2 className={"h1 mb-4 pb-lg-2"}>Dancing for a Greater Impact: Our Partnerships</h2>
                <p className={"mb-4 pb-1 pb-sm-2 pb-lg-3"}>We team up with local partners and charities to raise funds, sponsor prizes, and shine a spotlight on meaningful causes. Through dance and community events, we bring people together to support the amazing work they do.</p>
                <a href={"/contact"} className={"btn btn-primary"}>Contact us</a>
              </div>
              <div className={"col-lg-6 offset-lg-1"}>
                <div className={"row row-cols-sm-2 row-cols-1 g-4 align-items-center"}>
                  <div className={"col"}>
                    <div className={"card border-0"}>
                      <div className={"card-body m-xl-3 m-1 text-center "}>
                        <div className={"d-inline-block mb-4 pb-2"}>
                          <img src={"/assets/img/vibe/icons/about/cards/google.webp"} width={116} alt={"Google"} className={"d-dark-mode-none d-block"} />
                          <img src={"/assets/img/vibe/icons/about/cards/google-dark.webp"} width={116} alt={"Google"} className={"d-dark-mode-block d-none"} />
                        </div>
                        <h5 className={"mb-3 fs-lg fw-normal lh-1"}>
                          <span className={"h1 d-block w-100 mb-0"}>4.9/5</span>
                          Positive Feedback
                        </h5>
                        <div className={"mb-3 text-nowrap"}>
                          <i className={"bx bxs-star text-warning fs-sm"}></i>
                          <i className={"bx bxs-star text-warning fs-sm"}></i>
                          <i className={"bx bxs-star text-warning fs-sm"}></i>
                          <i className={"bx bxs-star text-warning fs-sm"}></i>
                          <i className={"bx bxs-star text-warning fs-sm"}></i>
                        </div>
                        <img src={"/assets/img/vibe/icons/about/cards/members-light.webp"} width={168} alt={"Members"} className={"d-dark-mode-none d-block mx-auto"} />
                        <img src={"/assets/img/vibe/icons/about/cards/members-dark.webp"} width={168} alt={"Members"} className={"d-dark-mode-block d-none mx-auto"} />
                      </div>
                    </div>
                  </div>
                  <div className={"col"}>
                    <div className={"card border-0"}>
                      <div className={"card-body m-xl-3 m-1 text-center"}>
                        <img src={"/assets/img/vibe/icons/about/cards/community.webp"} width={56} alt={"Icon"} className={"d-dark-mode-none d-block mx-auto mb-4"} />
                        <img src={"/assets/img/vibe/icons/about/cards/community-dark.webp"} width={56} alt={"Icon"} className={"d-dark-mode-block d-none mx-auto mb-4"} />
                        <h5 className={"mb-3 fs-lg fw-normal lh-1"}>
                          <span className={"h1 d-block w-100 mb-0"}>24/7</span>
                          Community building
                        </h5>
                      </div>
                    </div>
                    <div className={"card border-0 mt-4"}>
                      <div className={"card-body m-xl-3 m-1 bg-repeat-0 bg-position-top-end"} style={{ "backgroundImage": "url(/assets/img/about/graph.svg)" }}>
                        <h5 className={"mb-3 fs-lg fw-normal lh-1 mt-5"}>
                          <span className={"h1 d-block w-100 mb-0"}>12+</span>
                          partners and sponsors
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Brands (carousel) */}
            <div className={"swiper mx-n2 mt-lg-5 mt-sm-2 mt-md-4 pt-4"} data-swiper-options={"{\n            \"slidesPerView\": 2,\n            \"loop\": true,\n            \"autoplay\": {\n              \"delay\": 6000,\n              \"disableOnInteraction\": false\n            },\n            \"breakpoints\": {\n              \"500\": {\n                \"slidesPerView\": 3,\n                \"spaceBetween\": 8\n              },\n              \"650\": {\n                \"slidesPerView\": 4,\n                \"spaceBetween\": 8\n              },\n              \"900\": {\n                \"slidesPerView\": 5,\n                \"spaceBetween\": 8\n              },\n              \"1100\": {\n                \"slidesPerView\": 6,\n                \"spaceBetween\": 8\n              }\n            }\n          }"}>
              <div className={"swiper-wrapper align-items-center"}>

                {/* Item */}
                <div className={"swiper-slide py-3 d-flex align-items-center justify-content-center"}>
                  <div className={"card card-body bg-none border-0 px-2 mx-2"}>
                    <img src={"/assets/img/vibe/icons/about/brands/cheo.webp"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                  </div>
                </div>

                {/* Item */}
                <div className={"swiper-slide py-3 d-flex align-items-center justify-content-center"}>
                  <div className={"card card-body bg-none border-0 px-2 mx-2"}>
                    <img src={"/assets/img/vibe/icons/about/brands/lsf.webp"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                  </div>
                </div>

                {/* Item */}
                <div className={"swiper-slide py-3 d-flex align-items-center justify-content-center"}>
                  <div className={"card card-body bg-none border-0 px-2 mx-2"}>
                    <img src={"/assets/img/vibe/icons/about/brands/heart-and-stroke.webp"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                  </div>
                </div>

                {/* Item */}
                <div className={"swiper-slide py-3 d-flex align-items-center justify-content-center"}>
                  <div className={"card card-body bg-none border-0 px-2 mx-2"}>
                    <img src={"/assets/img/vibe/icons/about/brands/nuit-blanche.webp"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                  </div>
                </div>

                {/* Item */}
                <div className={"swiper-slide py-3 d-flex align-items-center justify-content-center"}>
                  <div className={"card card-body bg-none border-0 px-2 mx-2"}>
                    <img src={"/assets/img/vibe/icons/about/brands/byward.webp"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                  </div>
                </div>

                {/* Item */}
                <div className={"swiper-slide py-3 d-flex align-items-center justify-content-center"}>
                  <div className={"card card-body bg-none border-0 px-2 mx-2"}>
                    <img src={"/assets/img/vibe/icons/about/brands/ottawa-food-bank.webp"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                  </div>
                </div>
              </div>

              {/* Pagination (bullets) */}
              <div className={"swiper-pagination position-relative pt-2 mt-4"}></div>
            </div>
          </div>
        </section>


        {/* Locations */}
        <section className={"container pt-5 mb-5"} id="location">
          <div className={"row pb-xl-3"}>
            <div className={"col-md-6 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <div className={"gallery rounded-3 shadow-sm"}>
                <a href={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2802.217609623138!2d-75.7354418237303!3d45.3847809710729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce069c41d38c1d%3A0x55ec39f8b3748d47!2sAmigos%20Sports%20Bar!5e0!3m2!1sen!2sca!4v1789057630156!5m2!1sen!2sca"} data-iframe={"true"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Amigo’s, 858 Merivale Rd, Ottawa, ON</h6>"}>
                  <img src={"/assets/img/landing/medical/map.jpg"} alt={"Map cover"} />
                  <div className={"gallery-item-caption fs-sm fw-medium"}>Expand the map</div>
                </a>
              </div>
            </div>
            <div className={"col-xl-5 col-md-6 offset-xl-1"}>
              <h2 className={"h1 pb-4 mb-1 mb-lg-3"}>Two Locations for Tuesdays and Thursdays</h2>
              <ul className={"list-unstyled pb-3 mb-0 mb-lg-3"}>
                <li className={"d-flex mb-3"}>
                  <i className={"bx bx-map text-muted fs-xl mt-1 me-2"}></i>
                  Tuesday: 858 Merivale Rd, Ottawa
                  <br />
                  Thursday: 174 Rue Wilbrod St, Ottawa
                </li>
                <li className={"d-flex mb-3"}>
                  <i className={"bx bx-phone-call text-muted fs-xl mt-1 me-2"}></i>
                  (613) 620-6176
                </li>
                <li className={"d-flex mb-3"}>
                  <i className={"bx bx-time text-muted fs-xl mt-1 me-2"}></i>
                  <div>
                    <div><span className={"text-dark fw-semibold me-1"}>Tuesdays:</span>6:30 pm – 12:00 am</div>
                    <div><span className={"text-dark fw-semibold me-1"}>Thursdays:</span>7:00 pm – 12:00 am</div>
                  </div>
                </li>
                <li className={"d-flex mb-3"}>
                  <i className={"bx bx-envelope text-muted fs-xl mt-1 me-2"}></i>
                  vibesalsa@gmail.com
                </li>
              </ul>
              <a href={"/checkout"} className={"btn btn-primary shadow-primary btn-lg"}>Book your class today</a>
            </div>
          </div>
        </section>


        {/* Testimonials */}
        <section className={"container mb-5 pb-3 py-lg-4 py-xl-5"} id="testimonials">
          <div className={"row gy-4 gy-md-5 pt-3 py-md-4"}>
            <div className={"col-xl-2 col-lg-3 text-lg-start text-center"}>
              <h2 className={"mb-4 mb-xl-5 pb-2 pb-md-3 pb-lg-4"}>Check Out Our Google Reviews:</h2>
              <button type={"button"} id={"prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                <i className={"bx bx-chevron-left"}></i>
              </button>
              <button type={"button"} id={"next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                <i className={"bx bx-chevron-right"}></i>
              </button>
            </div>
            <div className={"col-lg-9 offset-xl-1"}>
              <div className={"swiper"} data-swiper-options={"{\n              \"loop\": true,\n              \"navigation\": {\n                \"prevEl\": \"#prev\",\n                \"nextEl\": \"#next\"\n              },\n              \"breakpoints\": {\n                \"0\": {\n                  \"slidesPerView\": 1\n                },\n                \"500\": {\n                  \"slidesPerView\": 2\n                },\n                \"768\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide h-auto p-2 pb-4"}>
                    <a href={"https://www.google.com/maps/contrib/114457022174278258177/place/ChIJ09PSymAHzkwRmv0G-8IUKqY/@45.3847429,-96.8266416,4z/data=!4m6!1m5!8m4!1e1!2s114457022174278258177!3m1!1e1?hl=en-CA&entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D"} target="_blank" className="text-decoration-none">
                      <figure className={"d-flex flex-column h-100 mt-4"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>Best spot in Ottawa for social dancing! Super welcoming if you're new, and easy to go solo or with friends. Best price and two locations and the community is genuinely very supportive!!</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                          </div>
                        </div>

                        <figcaption className={"d-flex align-items-center pt-4"}>

                          <img src={"/assets/img/vibe/icons/pfp/sandra.png"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Sandra Bojic</h6>
                            <span className={"fs-xs text-muted"}>6 months ago</span>
                          </div>
                        </figcaption>
                      </figure>
                    </a>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto p-2 pb-4"}>
                    <a href={"https://www.google.com/maps/contrib/103227466365139368033/place/ChIJ09PSymAHzkwRmv0G-8IUKqY/@45.3847429,-117.9203916,3z/data=!4m6!1m5!8m4!1e1!2s103227466365139368033!3m1!1e1?hl=en-CA&entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D"} target="_blank" className="text-decoration-none">
                      <figure className={"d-flex flex-column h-100 mt-4"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>I joined Vibe Salsa 3 months ago and absolutely love it. The instructors are great, the classes are so much fun, and everyone is incredibly friendly and welcoming...</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                          </div>
                        </div>
                        <figcaption className={"d-flex align-items-center pt-4"}>
                          <img src={"/assets/img/vibe/icons/pfp/lexmi.png"} width={48} className={"rounded-circle"} alt={"Robert Fox"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Lexmi Vijayasree</h6>
                            <span className={"fs-xs text-muted"}>2 months ago</span>
                          </div>
                        </figcaption>
                      </figure>
                    </a>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto p-2 pb-4"}>
                    <a href={"https://www.google.com/maps/contrib/116583998078212225599/place/ChIJ09PSymAHzkwRmv0G-8IUKqY/@45.4901473,-75.8003317,10z/data=!4m6!1m5!8m4!1e1!2s116583998078212225599!3m1!1e1?hl=en-CA&entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D"} target="_blank" className="text-decoration-none">
                    <figure className={"d-flex flex-column h-100 mt-4"}>
                      <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                        <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                          <i className={"bx bxs-quote-left"}></i>
                        </span>
                        <blockquote className={"card-body pb-3 mb-0"}>
                          <p className={"mb-0"}>I absolutely love Vibe Salsa. I walked in as a complete beginner and quickly felt welcomed and encouraged. The environment makes it easy to learn, improve, and most importantly, have fun...</p>
                        </blockquote>
                        <div className={"card-footer border-0 text-nowrap pt-0"}>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                        </div>
                      </div>
                      <figcaption className={"d-flex align-items-center pt-4"}>
                        <img src={"/assets/img/vibe/icons/pfp/marjolaine.png"} width={48} className={"rounded-circle"} alt={"Tito Orunesajo"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-sm fw-semibold mb-0"}>Marjolaine Walker</h6>
                          <span className={"fs-xs text-muted"}>9 months ago </span>
                        </div>
                      </figcaption>
                    </figure>
                    </a>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto p-2 pb-4"}>
                    <a href={"https://www.google.com/maps/contrib/102323867287961430766/place/ChIJ09PSymAHzkwRmv0G-8IUKqY/@29.3093621,-139.6206665,3z/data=!4m6!1m5!8m4!1e1!2s102323867287961430766!3m1!1e1?hl=en-CA&entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D"} target="_blank" className="text-decoration-none">
                    <figure className={"d-flex flex-column h-100 mt-4"}>
                      <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                        <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                          <i className={"bx bxs-quote-left"}></i>
                        </span>
                        <blockquote className={"card-body pb-3 mb-0"}>
                          <p className={"mb-0"}>I joined Vibe Salsa for what I thought would be a one-time class with a friend five weeks ago—and I’ve been hooked ever since. This community has brought so much joy into my life...</p>
                        </blockquote>
                        <div className={"card-footer border-0 text-nowrap pt-0"}>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                        </div>
                      </div>
                      <figcaption className={"d-flex align-items-center pt-4"}>
                        <img src={"/assets/img/vibe/icons/pfp/martina.png"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-sm fw-semibold mb-0"}>Martina Vavro</h6>
                          <span className={"fs-xs text-muted"}>6 months ago</span>
                        </div>
                      </figcaption>
                    </figure>
                    </a>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto p-2 pb-4"}>
                    <a href={"https://www.google.com/maps/contrib/102875973930509637499/place/ChIJ09PSymAHzkwRmv0G-8IUKqY/@48.2815067,-95.6284729,5z/data=!4m6!1m5!8m4!1e1!2s102875973930509637499!3m1!1e1?hl=en-CA&entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D"} target="_blank" className="text-decoration-none">
                    <figure className={"d-flex flex-column h-100 mt-4"}>
                      <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                        <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                          <i className={"bx bxs-quote-left"}></i>
                        </span>
                        <blockquote className={"card-body pb-3 mb-0"}>
                          <p className={"mb-0"}>It's not just about dancing. Vibe Salsa is a community of people who look forward to seeing each other improve and connect. For people who enjoy spending time in the house and hesitate...</p>
                        </blockquote>
                        <div className={"card-footer border-0 text-nowrap pt-0"}>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                          <i className={"bx bxs-star text-warning"}></i>
                        </div>
                      </div>
                      <figcaption className={"d-flex align-items-center pt-4"}>
                        <img src={"/assets/img/vibe/icons/pfp/mathiew.png"} width={48} className={"rounded-circle"} alt={"Robert Fox"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-sm fw-semibold mb-0"}>Mathiew Giroux</h6>
                          <span className={"fs-xs text-muted"}>7 months ago</span>
                        </div>
                      </figcaption>
                    </figure>
                    </a>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto p-2 pb-4"}>
                    <a href={"https://www.google.com/maps/contrib/111192759398826814619/reviews?hl=en-CA"} target="_blank" className="text-decoration-none">
                      <figure className={"d-flex flex-column h-100 mt-4"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-3 mb-0"}>
                            <p className={"mb-0"}>I’ve been attending Vibe Salsa workshops since last summer, and it has been a game-changer. Coming back to Canada wasn’t easy, and I don’t think I would have adjusted without this...</p>
                          </blockquote>
                          <div className={"card-footer border-0 text-nowrap pt-0"}>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                            <i className={"bx bxs-star text-warning"}></i>
                          </div>
                        </div>
                        <figcaption className={"d-flex align-items-center pt-4"}>
                          <img src={"/assets/img/vibe/icons/pfp/chantal.png"} width={48} className={"rounded-circle"} alt={"Tito Orunesajo"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-sm fw-semibold mb-0"}>Chantal Patton</h6>
                            <span className={"fs-xs text-muted"}>7 months ago</span>
                          </div>
                        </figcaption>
                      </figure>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


      </main>

      {/* Footer */}
      <HomeFooter />

      {/* Back to top button */}
      <a href={"#top"} className={"btn-scroll-top"} data-scroll={""}>
        <span className={"btn-scroll-top-tooltip text-muted fs-sm me-2"}>Top</span>
        <i className={"btn-scroll-top-icon bx bx-chevron-up"}></i>
      </a>

    </div>
  )
}
