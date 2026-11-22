import { useRef, type JSX } from 'react'
import HomeNavbar from '../components/HomeNavbar.tsx'
import HomeFooter from '../components/HomeFooter.tsx'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** File in public/. Example: public/assets/video/showreel.mp4 */
const showreelVideo = '/assets/video/vibe_video.mp4'

/** Converted from src/pages/landing-medical.html. Original HTML was not modified. */
export default function LandingMedicalPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


      {/* Page loading spinner */}



      {/* Page wrapper for sticky footer */}
      {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
      <main className={"page-wrapper"}>


        {/* Navbar */}
        <HomeNavbar type="relative" />


        {/* <!-- Fade transition --> */}
        <div className="swiper d-block d-lg-none swiper-nav-onhover shadow-primary" style={{ minHeight: '100vh' }} data-swiper-options='{
  "effect": "fade",
  "loop": true,
  "navigation": {
    "prevEl": ".btn-prev",
    "nextEl": ".btn-next"
  }
}'>
          <div className="swiper-wrapper">

            {/* <!-- Slide --> */}
            <div className="swiper-slide bg-light">
              <div className="h-100 bg-faded-info">
                <div className="position-relative d-flex align-items-center justify-content-center display-4">
                  <img src="/assets/img/vibe/IMG_4506-2.webp" className="object-fit-cover" alt="Vibe Salsa" />
                </div>
              </div>
            </div>

            {/* <!-- Slide --> */}
            <div className="swiper-slide bg-light">
              <div className="h-100 bg-faded-success">
                <div className="position-relative d-flex align-items-center justify-content-center display-4">
                  <img src="/assets/img/vibe/IMG_5832.webp" className="object-fit-cover" alt="Vibe Salsa" />
                </div>
              </div>
            </div>

            {/* <!-- Slide --> */}
            <div className="swiper-slide bg-light">
              <div className="h-100 bg-faded-warning">
                <div className="position-relative d-flex align-items-center justify-content-center display-4">
                  <img src="/assets/img/vibe/IMG_2381.webp" className="object-fit-cover" alt="Vibe Salsa" />
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* Hero */}
        <section className={"position-relative pt-md-3 pt-lg-5 mb-md-3 mb-lg-5"}>
          <div className={"container position-relative zindex-5 pt-lg-5 pt-0"}>
            <div className={"row mt-4 pt-4 pt-md-5"}>
              <div className={"col-xl-4 col-lg-5 text-center text-lg-start pb-3 pb-md-4 pb-lg-0"}>
                <h1 className={"fs-xl text-uppercase"}>The Destination for Latin Dance</h1>
                <h3 className={"display-4 pb-md-2 pb-lg-4"}>Learn To Salsa & Bachata</h3>
                <p className={"fs-lg"}>Catch the vibe? <a href={"/packages#packages"} className={"fw-medium"}>View our classes</a></p>
              </div>
              <div className={"col-xl-5 col-lg-6 offset-xl-1 position-relative zindex-5 mb-5 mb-lg-0"}>
                <div className={"rellax card glass-panel border-0 shadow-secondary py-2 p-sm-4 p-lg-5"} data-rellax-speed={"-1"} data-disable-parallax-down={"lg"}>
                  <div className={"card-body p-lg-3"}>
                    <h2 className={"text-primary pb-1 pb-md-3"}>Ottawa's Vibe Salsa</h2>
                    <p className={"fs-lg pb-2 pb-md-0 mb-4 mb-md-5"}>Discover salsa, bachata, and a welcoming Ottawa dance community. Learn at your own pace through differing class levels, meet great people from all walks of life, and bring your new moves straight to the social floor in a safe and supportive environment.</p>
                    <a href={"/about"} className={"btn btn-primary btn-lg"}>
                      About Us
                      <i className={"bx bx-right-arrow-alt lh-1 fs-4 ms-2 me-n2"}></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className={"d-none d-lg-block"} style={{ "marginTop": "-165px" }}></div>
            <div className={"row align-items-end"}>
              <div className={"col-lg-6 d-none d-lg-block"}>
                <img src={"/assets/img/vibe/IMG_5832.webp"} className={"rellax rounded-3"} alt={"Image"} data-rellax-speed={"1.35"} data-disable-parallax-down={"md"} />
              </div>
              <div className={"col-lg-6 d-flex flex-column flex-md-row align-items-center justify-content-between"}>
                <div className={"d-flex align-items-center ps-xl-5 mb-4 mb-md-0"}>
                  <div className={"btn btn-icon btn-secondary btn-lg pe-none rounded d-lg-none d-xl-inline-flex"}>
                    <i className={"bx bx-time text-primary fs-3"}></i>
                  </div>
                  <ul className={"list-unstyled ps-3 ps-lg-0 ps-xl-3 mb-0"}>
                    <li><strong className={"text-dark"}>Tuesday:</strong> 6:30 p.m – 12:00 a.m.</li>
                    <li><strong className={"text-dark"}>Thursday:</strong> 7:00 pm – 12:00 a.m.</li>
                  </ul>
                </div>
                <a href={"/about#location"} className={"btn btn-primary btn-lg shadow-primary"}>View our locations now</a>
              </div>
            </div>
          </div>
          <div className={"d-none d-lg-block position-absolute top-0 end-0 w-50 d-flex flex-column ps-3"} style={{ "height": "calc(100% - 108px)" }}>
            <div className={"w-100 h-100 overflow-hidden bg-position-center bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/vibe/IMG_4506-2.webp)", "borderBottomLeftRadius": ".5rem" }}></div>
          </div>
        </section>


        {/* Icon boxes (Features) */}
        <section className={"container py-5 mb-2 mb-md-4 mb-lg-5"}>
          <div className={"row row-cols-1 row-cols-md-3 g-4 pt-2 pt-md-4 pb-lg-2"}>

            {/* Item */}
            <div className={"col"}>
              <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
                <img src={"/assets/img/svgs/bachata.svg"} className="p-4" width={168} alt={"Doctor icon"} />
                <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                  <h3 className={"h5 mb-2 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>Bachata Class</h3>
                  <p className={"fs-sm mb-1"}>
                    A slow and sensual dance focusing on connection.
                  </p>
                  <a href={"/services#classes"} className={"btn btn-link stretched-link px-0"}>
                    Duration: 1 hour
                    <i className={"bx bx-right-arrow-alt fs-xl ms-1"}></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
                <img src={"/assets/img/svgs/salsa.svg"} className="p-4" width={168} alt={"Ambulance icon"} />
                <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                  <h3 className={"h5 mb-3 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>Salsa Class</h3>
                  <p className={"fs-sm mb-1"}>
                    An energetic dance focusing on technique and rhythm.
                  </p>
                  <a href={"/services#classes"} className={"btn btn-link stretched-link px-0"}>
                    Duration: 1 hour
                    <i className={"bx bx-right-arrow-alt fs-xl ms-1"}></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"col"}>
              <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
                <img src={"/assets/img/svgs/social.svg"} className="p-4" width={168} alt={"Virus icon"} />
                <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                  <h3 className={"h5 mb-2 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>Social Party</h3>
                  <p className={"fs-sm mb-1"}>The time to show off your new moves with people!</p>
                  <a href={"/services#socials"} className={"btn btn-link stretched-link px-0"}>
                    Duration: 1-3 hours
                    <i className={"bx bx-right-arrow-alt fs-xl ms-1"}></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Video showreel */}
        <section className={"container text-center pb-5 mb-3 mb-md-4 mb-lg-5"}>
          <h2 className={"h1 pt-1 mb-4"}>The Most Vibe-tastic Venue for Dance in the Capital for 4+ Years</h2>
          <div className={"row justify-content-center mb-md-2 mb-lg-5"}>
            <div className={"col-lg-6 col-md-8"}>
              <p className={"fs-lg text-muted mb-lg-0"}>Your next great night begins here. Learn a lifelong skill and connect with a different world of people tonight!</p>
            </div>
          </div>
          <div className={"position-relative rounded-3 overflow-hidden mb-lg-3"}>
            <video className={"d-block w-100"} src={showreelVideo} controls muted autoPlay loop playsInline poster={"/assets/video/video_thumbnail.webp"} />
          </div>
        </section>


        {/* Services */}
        <section className={"container pb-5 mb-md-2 mb-lg-5"}>
          <div className={"row"}>
            <div className={"col-lg-4 text-center text-lg-start pb-3 pb-lg-0 mb-4 mb-lg-0"}>
              <h2 className={"h1 mb-lg-4"}>Welcoming & Standout Classes</h2>
              <p className={"pb-4 mb-0 mb-lg-3"}>Taught by world-class professionals and veterans of Ottawa’s local dance community, our classes make learning feel natural, social, and fun. We appreciate your trust and presence and want to make sure you have a good time.</p>
              <a href={"/packages#packages"} className={"btn btn-primary shadow-primary btn-lg"}>View classes</a>
            </div>
            <div className={"col-xl-7 col-lg-8 offset-xl-1"}>
              <div className={"row row-cols-1 row-cols-md-2"}>
                <div className={"col"}>
                  <div className={"card card-hover bg-secondary border-0 mb-4"}>
                    <div className={"card-body d-flex align-items-start"}>
                      <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={36} height={36} fill={"#adb0c1"} viewBox={"0 0 24 24"}>{/* Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="m20.42 6.11-7.97-4c-.28-.14-.62-.14-.9 0l-7.97 4c-.31.15-.51.45-.55.79-.01.11-.96 10.76 8.55 15.01a.98.98 0 0 0 .82 0C21.91 17.66 20.97 7 20.95 6.9a.98.98 0 0 0-.55-.79ZM12 19.9C5.26 16.63 4.94 9.64 5 7.64l7-3.51 7 3.51c.04 1.99-.33 9.02-7 12.26"></path><path d="m11 12.59-1.29-1.3-1.42 1.42 2.71 2.7 4.71-4.7-1.42-1.42z"></path></svg>
                      </div>
                      <div className={"ps-4"}>
                        <h3 className={"h5 pb-2 mb-1"}>Beginner Friendly</h3>
                        <p className={"pb-2 mb-1"}>No experience, no problem. We help newcomers get started comfortably.</p>
                      </div>
                    </div>
                  </div>
                  <div className={"card card-hover bg-secondary border-0 mb-4"}>
                    <div className={"card-body d-flex align-items-start"}>
                      <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={36} height={36} fill={"#adb0c1"} viewBox={"0 0 24 24"}>{/* Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="M19.5 3h-5c-.83 0-1.5.67-1.5 1.5v15c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-15c0-.83-.67-1.5-1.5-1.5M19 19h-4V5h4zM4.5 11h5c.83 0 1.5-.67 1.5-1.5v-5c0-.83-.67-1.5-1.5-1.5h-5C3.67 3 3 3.67 3 4.5v5c0 .83.67 1.5 1.5 1.5M5 5h4v4H5zm-.5 16h5c.83 0 1.5-.67 1.5-1.5v-5c0-.83-.67-1.5-1.5-1.5h-5c-.83 0-1.5.67-1.5 1.5v5c0 .83.67 1.5 1.5 1.5m.5-6h4v4H5z"></path></svg>
                      </div>
                      <div className={"ps-4"}>
                        <h3 className={"h5 pb-2 mb-1"}>Structured Lessons</h3>
                        <p className={"pb-2 mb-1"}>Thoughtfully designed lessons that make every class easy to follow.</p>
                      </div>
                    </div>
                  </div>
                  <div className={"card card-hover bg-secondary border-0 mb-4"}>
                    <div className={"card-body d-flex align-items-start"}>
                      <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={36} height={36} fill={"#adb0c1"} viewBox={"0 0 24 24"}>{/* Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="M4 2H2v19c0 .55.45 1 1 1h19v-2H4z"></path><path d="M15.4 12.8c.4.3.96.26 1.31-.09l5-5L20.3 6.3l-4.39 4.39-3.31-2.48c-.4-.3-.96-.26-1.31.09l-6 6 1.41 1.41 5.39-5.39z"></path></svg>
                      </div>
                      <div className={"ps-4"}>
                        <h3 className={"h5 pb-2 mb-1"}>Progressive Learning</h3>
                        <p className={"pb-2 mb-1"}>Grow steadily by building from foundational steps to complex patterns.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={"col"}>
                  <div className={"card card-hover bg-secondary border-0 mb-4"}>
                    <div className={"card-body d-flex align-items-start"}>
                      <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={36} height={36} fill={"#adb0c1"} viewBox={"0 0 24 24"}>{/* Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="M9.88 18.36a3 3 0 0 1-4.24 0 3 3 0 0 1 0-4.24l2.83-2.83-1.41-1.41-2.83 2.83a5.003 5.003 0 0 0 0 7.07c.98.97 2.25 1.46 3.54 1.46s2.56-.49 3.54-1.46l2.83-2.83-1.41-1.41-2.83 2.83Zm2.83-14.14L9.88 7.05l1.41 1.41 2.83-2.83a3 3 0 0 1 4.24 0 3 3 0 0 1 0 4.24l-2.83 2.83 1.41 1.41 2.83-2.83a5.003 5.003 0 0 0 0-7.07 5.003 5.003 0 0 0-7.07 0Z"></path><path d="m16.95 8.46-.71-.7-.7-.71-4.25 4.24-4.24 4.25.71.7.7.71 4.25-4.24z"></path></svg>
                      </div>
                      <div className={"ps-4"}>
                        <h3 className={"h5 pb-2 mb-1"}>Connection Focused</h3>
                        <p className={"pb-2 mb-1"}>Communicate clearly through signals while dancing with a partner.</p>
                      </div>
                    </div>
                  </div>
                  <div className={"card card-hover bg-secondary border-0 mb-4"}>
                    <div className={"card-body d-flex align-items-start"}>
                      <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={36} height={36} fill={"#adb0c1"} viewBox={"0 0 24 24"}>{/* Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="M16.83 7.17c-.1-.1-.21-.2-.32-.3.3-.51.49-1.12.49-1.87 0-2.93-2.39-4-4-4v2c.46 0 2 .17 2 2 0 .18-.03.33-.07.48-1.1-.89-2.21-1.63-3.24-2.13-2.49-1.19-3.76-.69-4.39-.06-.17.17-.32.38-.44.65s-.04.11-.04.11c-.04.1-.07.2-.1.31L2.49 17.34a3.27 3.27 0 0 0 .81 3.36c.63.63 1.47.97 2.33.97.34 0 .69-.05 1.03-.16l13.14-4.28c.08-.03.17-.05.25-.08h.02c.27-.12.48-.27.65-.44.63-.63 1.13-1.9-.06-4.39a15.6 15.6 0 0 0-1.47-2.41c.76-.52 1.7-.91 2.83-.91V7c-1.67 0-3.03.59-4.08 1.34-.35-.39-.71-.78-1.09-1.17Zm-4.98 10c-.42-.2-.89-.49-1.36-.84-.51-.38-1.02-.82-1.51-1.31s-.93-.99-1.31-1.51a9 9 0 0 1-.84-1.36c-.18-.38-.26-.64-.29-.81l1.05-3.23c.8 1.52 2.04 3.17 3.58 4.71s3.19 2.78 4.71 3.58l-3.23 1.05c-.16-.03-.43-.1-.81-.29Zm-5.81 2.44a1.31 1.31 0 0 1-1.65-1.65l1.26-3.87c.13.2.26.4.41.61.44.59.94 1.17 1.5 1.73s1.14 1.06 1.73 1.5c.21.15.41.28.61.41L6.03 19.6Zm13.26-4.32s-.01 0-.02.01l-.16.05c-.3.04-.94-.04-1.94-.51-1.43-.68-3.06-1.9-4.59-3.43S9.85 8.25 9.16 6.82c-.48-1-.56-1.64-.51-1.94l.05-.16s0-.02.01-.02c.04-.04.15-.07.33-.07.34 0 .93.12 1.79.52.8.38 1.67.95 2.55 1.63-.68.2-1.32.21-1.37.21v2c.84 0 2.03-.2 3.05-.76.12.12.25.22.37.34.36.36.7.72 1.02 1.09-.85.95-1.29 1.8-1.33 1.88l1.79.89s.28-.54.8-1.17c.46.65.86 1.29 1.15 1.9.62 1.3.57 2 .45 2.12Z"></path></svg>
                      </div>
                      <div className={"ps-4"}>
                        <h3 className={"h5 pb-2 mb-1"}>Practical Application</h3>
                        <p className={"pb-2 mb-1"}>Take what you learn straight to the social floor to practice what you learned.</p>
                      </div>
                    </div>
                  </div>
                  <div className={"card card-hover bg-secondary border-0 mb-4"}>
                    <div className={"card-body d-flex align-items-start"}>
                      <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={36} height={36} fill={"#adb0c1"} viewBox={"0 0 24 24"}>{/* Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="M16.13 9.64c-.17-.95-1-1.64-1.97-1.64H9.83c-.97 0-1.79.69-1.97 1.64L6.16 19H3.99v2h16v-2h-2.17l-1.7-9.36ZM8.19 19l1.64-9h4.33l1.64 9H8.2ZM11 4.5V6h2V3h-2zm8 6.5v2h3v-2zM5 12v-1H2v2h3zm12.3-6.72-1.06 1.06.71.71.71.71 1.06-1.06 1.06-1.06-.71-.71-.71-.71zM5.64 4.22l-.71.71-.71.71L5.28 6.7l1.06 1.06.71-.71.71-.71L6.7 5.28z"></path></svg>
                      </div>
                      <div className={"ps-4"}>
                        <h3 className={"h5 pb-2 mb-1"}>Safe Inclusivity</h3>
                        <p className={"pb-2 mb-1"}>Dance in a space where the safety of our community is always a top priority.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* CTA carousel */}
        <section className={"pb-5 mb-2 mb-md-4 mb-lg-5"} style={{ "paddingTop": "80px" }}>
          <div className={"bg-secondary pb-lg-4 pb-xl-5"}>
            <div className={"container pb-4 pb-md-5"}>
              <div className={"row"}>
                <div className={"col-xl-5 col-lg-6"} style={{ "marginTop": "-80px" }}>

                  {/* Swiper tabs */}
                  <div className={"swiper-tabs mx-auto"} style={{ "maxWidth": "526px" }}>
                    <div id={"image-1"} className={"swiper-tab active"}>
                      <img src={"/assets/img/vibe/IMG_5089_resized.webp"} className={"rounded-3"} alt={"Image"} />
                    </div>
                    <div id={"image-2"} className={"swiper-tab"}>
                      <img src={"/assets/img/vibe/IMG_5453_resized.webp"} className={"rounded-3"} alt={"Image"} />
                    </div>
                  </div>
                </div>
                <div className={"col-xl-5 col-lg-6 offset-xl-1 pt-2 pt-md-4 pt-lg-5 mt-4"}>

                  {/* Slider prev/next buttons */}
                  <div className={"d-flex justify-content-center justify-content-lg-start pb-3 mb-3"}>
                    <button type={"button"} id={"prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                      <i className={"bx bx-chevron-left"}></i>
                    </button>
                    <button type={"button"} id={"next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                      <i className={"bx bx-chevron-right"}></i>
                    </button>
                  </div>

                  {/* Swiper slider */}
                  <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                  \"spaceBetween\": 30,\n                  \"loop\": true,\n                  \"tabs\": true,\n                  \"navigation\": {\n                    \"prevEl\": \"#prev\",\n                    \"nextEl\": \"#next\"\n                  }\n                }"}>
                    <div className={"swiper-wrapper text-center text-lg-start"}>

                      {/* Item */}
                      <div className={"swiper-slide pb-4"} data-swiper-tab={"#image-1"}>
                        <h2 className={"h1 mb-4"}>Don't Miss Out — Attend the Classes <span className={"text-primary"}>In-Person</span></h2>
                        <p className={"pb-2 pb-xl-0 mb-4 mb-xl-5"}>Understanding proper footwork and weight transfer sets you up for success. Proper connection and frame make it easier to communicate clearly with your partner through lead and follow. Online videos can offer inspiration, but our guided lessons acutally will teach.</p>
                      </div>

                      {/* Item */}
                      <div className={"swiper-slide pb-4"} data-swiper-tab={"#image-2"}>
                        <h2 className={"h1 mb-4"}>Take the <span className={"text-danger"}>Brave Leap</span>, Dance During the Social</h2>
                        <p className={"pb-2 pb-xl-0 mb-4 mb-xl-5"}>Take the floor while the lesson is still fresh to reinforce what you learned. Step out of your comfort zone to build confidence, adaptability, and connection. Dance isn’t just memorizing patterns—it’s learning to listen, respond, and move in the moment.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Team */}
        <section className={"container pt-xl-2 pb-5 mb-md-3 mb-lg-5"}>
          <div className={"d-md-flex align-items-center justify-content-between text-center text-md-start pb-1 pb-lg-0 mb-4 mb-lg-5"}>
            <h2 className={"h1 mb-md-0"}>Vibe's Amazing Team</h2>
            <a href={"/about#team"} className={"btn btn-outline-primary"}>
              See the whole team
              <i className={"bx bx-right-arrow-alt fs-xl ms-2 me-n1"}></i>
            </a>
          </div>
          <div className={"row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4"}>

            {/* Item */}
            <div className={"col"}>
              <div className={"card card-hover border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <img src={"/assets/img/vibe/IMG_3121_resized.webp"} className={"rounded-3"} alt={"Dr. Ronald Richards"} />
                  <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                    <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                    <div className={"position-relative d-flex zindex-2"}>
                      <a href={"https://www.facebook.com/master.james.splinter"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                        <i className={"bx bxl-facebook"}></i>
                      </a>
                      <a href={"https://www.instagram.com/james_splinter/"} target="_blank" className={"btn btn-icon btn-secondary btn-instagram btn-sm bg-white me-2"} aria-label={"instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>James Splinter</h3>
                  <p className={"fs-sm mb-2"}>Founder</p>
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
                      <a href={"https://www.instagram.com/mimzremy/"} target="_blank" className={"btn btn-icon btn-secondary btn-instagram btn-sm bg-white me-2"} aria-label={"instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Nohémie Rémy</h3>
                  <p className={"fs-sm mb-2"}>Manager - Instructor</p>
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
                      <a href={"https://www.instagram.com/lfortch/"} target="_blank" className={"btn btn-icon btn-secondary btn-instagram btn-sm bg-white me-2"} aria-label={"instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Lauren Fortier</h3>
                  <p className={"fs-sm mb-2"}>Instructor</p>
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
                      <a href={"https://www.instagram.com/john_ngr/"} target="_blank" className={"btn btn-icon btn-secondary btn-instagram btn-sm bg-white me-2"} aria-label={"instagram"}>
                        <i className={"bx bxl-instagram"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card-body text-center p-3"}>
                  <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>John Gonzalez</h3>
                  <p className={"fs-sm mb-2"}>Instructor</p>
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* Latest news */}
        <section className={"container pb-5 mb-1 mb-md-4 mb-lg-5"}>
          <h2 className={"h1 text-center pt-1 pb-4 mb-1 mb-lg-3"}>Some of Our Reviews</h2>
          <div className={"position-relative px-xl-5"}>

            {/* Slider prev/next buttons */}
            <button type={"button"} id={"prev-news"} className={"btn btn-prev btn-icon btn-sm position-absolute top-50 start-0 translate-middle-y d-none d-xl-inline-flex"} aria-label={"Previous"}>
              <i className={"bx bx-chevron-left"}></i>
            </button>
            <button type={"button"} id={"next-news"} className={"btn btn-next btn-icon btn-sm position-absolute top-50 end-0 translate-middle-y d-none d-xl-inline-flex"} aria-label={"Next"}>
              <i className={"bx bx-chevron-right"}></i>
            </button>

            {/* Slider */}
            <div className={"px-xl-2"}>
              <div className={"swiper mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"loop\": true,\n              \"pagination\": {\n                \"el\": \".swiper-pagination\",\n                \"clickable\": true\n              },\n              \"navigation\": {\n                \"prevEl\": \"#prev-news\",\n                \"nextEl\": \"#next-news\"\n              },\n              \"breakpoints\": {\n                \"500\": {\n                  \"slidesPerView\": 2\n                },\n                \"1000\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide h-auto pb-3"}>
                    <article className={"card h-100 border-0 shadow-sm mx-2"}>
                      <div className={"position-relative"}>
                        <img src={"/assets/img/vibe/IMG_5259_resized.webp"} className={"card-img-top"} alt={"Image"} />
                      </div>
                      <div className={"card-body pb-4"}>
                        <div className={"d-flex align-items-center justify-content-between mb-3"}>
                          <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Intermediate</a>
                          <span className={"fs-sm text-muted"}>8 months dancing...</span>
                        </div>
                        <h6 className={"h6 mb-0"}>
                          Really welcoming community, I've made some great friends here
                        </h6>
                      </div>
                      <div className={"card-footer py-4"}>
                        <a href={"https://www.instagram.com/wentaoluk/"} target="_blank" className={"d-flex align-items-center text-decoration-none"}>
                          <img src={"/assets/img/vibe/icons/pfp/luke_pfp.webp"} className={"rounded"} width={48} alt={"Avatar"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-base fw-semibold mb-0"}>Luke Suzuki</h6>
                          </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto pb-3"}>
                    <article className={"card h-100 border-0 shadow-sm mx-2"}>
                      <div className={"position-relative"}>
                        <img src={"/assets/img/vibe/IMG_5058_resized.webp"} className={"card-img-top"} alt={"Image"} />
                      </div>
                      <div className={"card-body pb-4"}>
                        <div className={"d-flex align-items-center justify-content-between mb-3"}>
                          <span className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Advanced</span>
                          <span className={"fs-sm text-muted"}>2 years dancing...</span>
                        </div>
                        <h6 className={"h6 mb-0"}>
                          Great environment for learning, connection, and community
                        </h6>
                      </div>
                      <div className={"card-footer py-4"}>
                        <a href={"https://www.instagram.com/fit_withnick/"} target="_blank" className={"d-flex align-items-center text-decoration-none"}>
                          <img src={"/assets/img/vibe/icons/pfp/nick_pfp.webp"} className={"rounded"} width={48} alt={"Avatar"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-base fw-semibold mb-0"}>Nick Benoit</h6>
                          </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto pb-3"}>
                    <article className={"card h-100 border-0 shadow-sm mx-2"}>
                      <div className={"position-relative"}>
                        <img src={"/assets/img/vibe/IMG_6145.webp"} className={"card-img-top"} alt={"Image"} />
                      </div>
                      <div className={"card-body pb-4"}>
                        <div className={"d-flex align-items-center justify-content-between mb-3"}>
                          <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Intermediate</a>
                          <span className={"fs-sm text-muted"}>2 years dancing...</span>
                        </div>
                        <h6 className={"h6 mb-0"}>
                          Moves you beyond social and integrates you into the community
                        </h6>
                      </div>
                      <div className={"card-footer py-4"}>
                        <a href={"https://www.instagram.com/mathiewroy/"} target="_blank" className={"d-flex align-items-center text-decoration-none"}>
                          <img src={"/assets/img/vibe/icons/pfp/mathiew_pfp.webp"} className={"rounded"} width={48} alt={"Avatar"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-base fw-semibold mb-0"}>Mathiew Roy</h6>
                          </div>
                        </a>
                      </div>
                    </article>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto pb-3"}>
                    <article className={"card h-100 border-0 shadow-sm mx-2"}>
                      <div className={"position-relative"}>
                        <img src={"/assets/img/vibe/IMG_4568_resized.webp"} className={"card-img-top"} alt={"Image"} />
                      </div>
                      <div className={"card-body pb-4"}>
                        <div className={"d-flex align-items-center justify-content-between mb-3"}>
                          <span className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Advanced</span>
                          <span className={"fs-sm text-muted"}>4 years dancing...</span>
                        </div>
                        <h6 className={"h6 mb-0"}>
                          Always great times, great dances and great people at Vibe Salsa
                        </h6>
                      </div>
                      <div className={"card-footer py-4"}>
                        <a href={"https://www.instagram.com/danielvilleneuve9724/"} target="_blank" className={"d-flex align-items-center text-decoration-none"}>
                          <img src={"/assets/img/vibe/icons/pfp/dan_pfp.webp"} className={"rounded"} width={48} alt={"Avatar"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-base fw-semibold mb-0"}>Dan Villeneuve</h6>
                          </div>
                        </a>
                      </div>
                    </article>
                  </div>
                </div>

                {/* Pagination (bullets) */}
                <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
              </div>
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


    </div>
  )
}
