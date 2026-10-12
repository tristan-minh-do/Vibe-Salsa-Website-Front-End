import { useRef, type JSX } from 'react'
import HomeNavbar from '../components/HomeNavbar.tsx'
import HomeFooter from '../components/HomeFooter.tsx'
import { useThemeEffects } from '../hooks/useThemeEffects'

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
      <HomeNavbar type="absolute"/>

      {/* Hero */}
      <section className={"position-relative pt-md-3 pt-lg-5 mb-md-3 mb-lg-5"}>
        <div className={"container position-relative zindex-5 pt-5"}>
          <div className={"row mt-4 pt-5"}>
            <div className={"col-xl-4 col-lg-5 text-center text-lg-start pb-3 pb-md-4 pb-lg-0"}>
              <h1 className={"fs-xl text-uppercase"}>The Destination for Latin Dance</h1>
              <h3 className={"display-4 pb-md-2 pb-lg-4"}>Learn To Salsa & Bachata</h3>
              <p className={"fs-lg"}>Catch the vibe? <a href={"/prices"} className={"fw-medium"}>View our classes</a></p>
            </div>
            <div className={"col-xl-5 col-lg-6 offset-xl-1 position-relative zindex-5 mb-5 mb-lg-0"}>
              <div className={"rellax card bg-primary border-0 shadow-primary py-2 p-sm-4 p-lg-5"} data-rellax-speed={"-1"} data-disable-parallax-down={"lg"}>
                <div className={"card-body p-lg-3"}>
                  <h2 className={"text-light pb-1 pb-md-3"}>Ottawa's Vibe Salsa</h2>
                  <p className={"fs-lg text-light pb-2 pb-md-0 mb-4 mb-md-5"}>Discover salsa, bachata, and a welcoming Ottawa dance community. Learn at your own pace through differing class levels, meet great people from all walks of life, and bring your new moves straight to the social floor in a safe and supportive environment.</p>
                  <a href={"/about"} className={"btn btn-light btn-lg"}>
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
              <img src={"/assets/img/landing/medical/hero-img-2.jpg"} className={"rellax rounded-3"} alt={"Image"} data-rellax-speed={"1.35"} data-disable-parallax-down={"md"} />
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
              <a href={"#locations"} className={"btn btn-primary btn-lg shadow-primary"}>View our locations now</a>
            </div>
          </div>
        </div>
        <div className={"d-none d-lg-block position-absolute top-0 end-0 w-50 d-flex flex-column ps-3"} style={{ "height": "calc(100% - 108px)" }}>
          <div className={"w-100 h-100 overflow-hidden bg-position-center bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/landing/medical/hero-img-1.jpg)", "borderBottomLeftRadius": ".5rem" }}></div>
        </div>
      </section>


      {/* Icon boxes (Features) */}
      <section className={"container py-5 mb-2 mb-md-4 mb-lg-5"}>
        <div className={"row row-cols-1 row-cols-md-3 g-4 pt-2 pt-md-4 pb-lg-2"}>

          {/* Item */}
          <div className={"col"}>
            <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
              <img src={"/assets/img/landing/medical/icons/doctor.svg"} width={168} alt={"Doctor icon"} />
              <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                <h3 className={"h5 mb-2 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>Bachata Class</h3>
                <p className={"fs-sm mb-1"}>
                  A slow and sensual dance focusing on connection.
                </p>
                <a href={"/services#bachata"} className={"btn btn-link stretched-link px-0"}>
                  Duration: 1 hour
                  <i className={"bx bx-right-arrow-alt fs-xl ms-1"}></i>
                </a>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
              <img src={"/assets/img/landing/medical/icons/ambulance.svg"} width={168} alt={"Ambulance icon"} />
              <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                <h3 className={"h5 mb-3 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>Salsa Class</h3>
                <p className={"fs-sm mb-1"}>
                  An energetic dance focusing on technique and rhythm.
                </p>
                <a href={"/services#salsa"} className={"btn btn-link stretched-link px-0"}>
                  Duration: 1 hour
                  <i className={"bx bx-right-arrow-alt fs-xl ms-1"}></i>
                </a>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
              <img src={"/assets/img/landing/medical/icons/virus.svg"} width={168} alt={"Virus icon"} />
              <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                <h3 className={"h5 mb-2 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>Social Party</h3>
                <p className={"fs-sm mb-1"}>The time to show off your new moves with people!</p>
                <a href={"/services#social"} className={"btn btn-link stretched-link px-0"}>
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
          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center zindex-5"}>
            <a href={"https://www.youtube.com/watch?v=wJC1LFT_GD0"} className={"btn btn-video btn-icon btn-xl stretched-link bg-white"} data-bs-toggle={"video"} aria-label={"Play video"}>
              <i className={"bx bx-play"}></i>
            </a>
          </div>
          <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-35"}></span>
          <img src={"/assets/img/landing/medical/video-cover.jpg"} alt={"Cover image"} />
        </div>
      </section>


      {/* Services */}
      <section className={"container pb-5 mb-md-2 mb-lg-5"}>
        <div className={"row"}>
          <div className={"col-lg-4 text-center text-lg-start pb-3 pb-lg-0 mb-4 mb-lg-0"}>
            <h2 className={"h1 mb-lg-4"}>Welcoming & Standout Classes</h2>
            <p className={"pb-4 mb-0 mb-lg-3"}>Taught by world-class professionals and veterans of Ottawa’s local dance community, our classes make learning feel natural, social, and fun. We appreciate your trust and presence and want to make sure you have a good time.</p>
            <a href={"/services#packages"} className={"btn btn-primary shadow-primary btn-lg"}>View classes</a>
          </div>
          <div className={"col-xl-7 col-lg-8 offset-xl-1"}>
            <div className={"row row-cols-1 row-cols-md-2"}>
              <div className={"col"}>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/cardiology.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Beginner Friendly</h3>
                      <p className={"pb-2 mb-1"}>No experience, no partner, no problem. We help newcomers get started with basics.</p>
                    </div>
                  </div>
                </div>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/scalpel.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Structured Curriculum</h3>
                      <p className={"pb-2 mb-1"}>Thoughtfully designed lessons that make every class easy to follow.</p>
                    </div>
                  </div>
                </div>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/x-ray.svg"} width={28} alt={"Icon"} />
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
                      <img src={"/assets/img/landing/medical/services/stethoscope.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Connection Focused</h3>
                      <p className={"pb-2 mb-1"}>Develop clear communication and responsiveness while dancing with a partner.</p>
                    </div>
                  </div>
                </div>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/lungs.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Practical Practice</h3>
                      <p className={"pb-2 mb-1"}>Take what you learn straight to the social floor through guided application.</p>
                    </div>
                  </div>
                </div>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/tooth.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Safe Inclusivity</h3>
                      <p className={"pb-2 mb-1"}>Dance freely in a space where the safety and comfort of our community is a priority.</p>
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
                    <img src={"/assets/img/landing/medical/cta/01.jpg"} className={"rounded-3"} alt={"Image"} />
                  </div>
                  <div id={"image-2"} className={"swiper-tab"}>
                    <img src={"/assets/img/landing/medical/cta/02.jpg"} className={"rounded-3"} alt={"Image"} />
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
                <img src={"/assets/img/team/16.jpg"} className={"rounded-3"} alt={"Dr. Ronald Richards"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram btn-sm bg-white me-2"} aria-label={"instagram"}>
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
                <img src={"/assets/img/team/17.jpg"} className={"rounded-3"} alt={"Nohémie Rémy"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram btn-sm bg-white me-2"} aria-label={"instagram"}>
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
                <img src={"/assets/img/team/18.jpg"} className={"rounded-3"} alt={"Dr. Jerome Bell"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram btn-sm bg-white me-2"} aria-label={"instagram"}>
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
                <img src={"/assets/img/team/19.jpg"} className={"rounded-3"} alt={"Dr. Ralph Edwards"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram btn-sm bg-white me-2"} aria-label={"instagram"}>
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
      <section className={"container py-5 mb-1 mb-md-4 mb-lg-5"}>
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
                      <img src={"/assets/img/landing/medical/news/01.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Beginner</a>
                        <span className={"fs-sm text-muted"}>2 months dancing...</span>
                      </div>
                      <h6 className={"h6 mb-0"}>
                        <a href={"#"}>Updates on COVID-19 vaccination efforts in your area</a>
                      </h6>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/36.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Ralph Edwards</h6>
                          <span className={"fs-sm text-muted"}>MBBS, MD Gynaecology</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <img src={"/assets/img/landing/medical/news/02.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Intermediate</a>
                        <span className={"fs-sm text-muted"}>1 year dancing...</span>
                      </div>
                      <h6 className={"h6 mb-0"}>
                        <a href={"#"}>New drug to halt dementia after multiple head injuries</a>
                      </h6>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/37.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Jenny Wilson</h6>
                          <span className={"fs-sm text-muted"}>Ph.D. Physiology</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <img src={"/assets/img/landing/medical/news/03.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Beginner</a>
                        <span className={"fs-sm text-muted"}>3 weeks dancing...</span>
                      </div>
                      <h6 className={"h6 mb-0"}>
                        <a href={"#"}>Empowering women to make their health a priority</a>
                      </h6>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/38.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Albert Flores</h6>
                          <span className={"fs-sm text-muted"}>M.Sc. Clinical Neuroscience</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <img src={"/assets/img/landing/medical/news/04.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Advanced</a> 
                        <span className={"fs-sm text-muted"}>2 years dancing...</span>
                      </div>      
                      <h6 className={"h6 mb-0"}>
                        <a href={"#"}>Vitamin D: benefits, deficiency, sources, and dosage</a>
                      </h6>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/37.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Jenny Wilson</h6>
                          <span className={"fs-sm text-muted"}>Ph.D. Physiology</span>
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


      {/* Contacts */}
      <section className={"container pb-5 mb-1 mb-md-4 mb-lg-5"} id="locations">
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
