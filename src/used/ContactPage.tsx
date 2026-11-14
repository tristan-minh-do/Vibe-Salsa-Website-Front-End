import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'
import { DarkFooter, DarkNavbar, HomeFooter } from '../components'

/** Converted from src/pages/contacts-v1.html. Original HTML was not modified. */
export default function ContactPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


      {/* Page loading spinner */}



      {/* Page wrapper for sticky footer */}
      {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
      <main className={"page-wrapper"}>

        <DarkNavbar type="absolute" />

        {/* Hero */}
        <section className={"position-relative pt-5 bg-dark"} data-bs-theme={"dark"}>

          {/* Content */}
          <div className={"container position-relative zindex-2 pt-5 pb-2 pb-md-0"}>

            {/* Breadcrumb */}
            <nav className={"pt-lg-4"} aria-label={"breadcrumb"}>
              <ol className={"breadcrumb mb-0"}>
                <li className={"breadcrumb-item"}>
                  <a href={"/"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
                </li>
                <li className={"breadcrumb-item active"} aria-current={"page"}>Contact</li>
              </ol>
            </nav>

            <div className={"row justify-content-center pt-3 mt-3"}>
              <div className={"col-xl-6 col-lg-7 col-md-8 col-sm-10 text-center"}>
                <h1 className={"mb-4"}>Get in Touch</h1>
                <p className={"text-body fs-lg pb-3 mb-3"}>Not sure which class to try? Curious about private lessons, packages, or working together? Send us a message! We're never too far away.</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"https://www.facebook.com/vibesalsa"} target="_blank" className={"btn btn-icon btn-secondary btn-facebook rounded-circle mx-2"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"https://www.instagram.com/vibesalsa"} target="_blank" className={"btn btn-icon btn-secondary btn-instagram rounded-circle mx-2"} aria-label={"Instagram"}>
                    <i className={"bx bxl-instagram"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-secondary btn-whatsapp rounded-circle mx-2"} aria-label={"WhatsApp"}>
                    <i className={"bx bxl-whatsapp"}></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom shape */}
          <div className={"d-flex position-absolute top-100 start-0 w-100 overflow-hidden mt-n5"} style={{ "color": "#151515" }}>
            <div className={"position-relative start-50 translate-middle-x flex-shrink-0 mt-n5 mt-md-n3 mt-lg-n1"} style={{ "width": "3788px" }}>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={3788} height={144} viewBox={"0 0 3788 144"}><path fill={"currentColor"} d={"M0,0h3788.7c-525,90.2-1181.7,143.9-1894.3,143.9S525,90.2,0,0z"}></path></svg>
            </div>
          </div>
        </section>


        {/* Email + Phone */}
        <section className={"container py-5 my-md-2 my-lg-4 my-xl-5"}>
          <div className={"row justify-content-center pt-5 pb-1 pb-sm-2 pb-md-3"}>
            <div className={"col-xxl-8 col-xl-9 col-lg-10 pt-sm-2 pt-md-5"}>
              <div className={"d-sm-flex"}>
                <div className={"d-flex flex-column w-sm-50 border-0 bg-transparent text-center px-sm-1 px-md-5 pb-3 pb-sm-0 mb-4 mb-sm-0"}>
                  <div className={"card-body p-0"}>
                    <div className={"d-inline-block bg-secondary text-primary rounded-circle fs-3 lh-1 p-3 mb-3"}>
                      <i className={"bx bx-envelope"}></i>
                    </div>
                    <p className={"pb-2 pb-sm-3 mb-3"}>Please feel free to send us an email. We will respond as soon as possible.</p>
                  </div>
                  <div className={"card-footer border-0 p-0"}>
                    <a href={"mailto:email@example.com"} className={"btn btn-lg btn-primary"}>Send email</a>
                  </div>
                </div>
                <div className={"vr text-border d-none d-sm-inline-block m-4"}></div>
                <div className={"card w-sm-50 border-0 bg-transparent text-center px-sm-1 px-md-5"}>
                  <div className={"card-body p-0"}>
                    <div className={"d-inline-block bg-secondary text-primary rounded-circle fs-3 lh-1 p-3 mb-3"}>
                      <i className={"bx bx-group"}></i>
                    </div>
                    <p className={"pb-2 pb-sm-3 mb-3"}>We are also available and active on our social media platforms.</p>
                  </div>
                  <div className={"card-footer border-0 p-0"}>
                    <a href={"tel:4065550120"} className={"btn btn-lg btn-primary"}>DM us</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ (Accordion) */}
        <section className={"container mb-5"}>
          <div className={"bg-secondary rounded-3 py-5 px-3 px-sm-4 px-md-0"}>
            <h2 className={"text-center pt-md-1 pt-lg-3 pt-xl-4 pb-4 mt-xl-1 mb-2"}>Frequently Asked Questions</h2>
            <div className={"row justify-content-center pb-lg-4 pb-xl-5"}>
              <div className={"col-xl-8 col-lg-9 col-md-10 pb-md-2"}>
                <div className={"accordion"} id={"faq"}>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-1"} aria-expanded={"true"} aria-controls={"q-1"}>Can I come if I've never danced before?</button>
                    </h3>
                    <div className={"accordion-collapse collapse show"} id={"q-1"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Absolutely! It’s normal to feel nervous and excited when learning something new, and our teachers understand. We’ve all been there! Vibe Salsa is a welcoming, judgment-free, bully-free space where you can ask questions, make mistakes, and build confidence. You don’t need to know the steps before you arrive. That’s what we’re here for!</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-2"} aria-expanded={"false"} aria-controls={"q-2"}>Do I need a partner to join the class?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-2"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>No, you don’t need a partner to join! If you’re coming solo, our classes are a great way to meet new people while learning together. We rotate partners throughout the class, giving everyone a chance to dance with leads and followers of different heights, sizes, and styles. It’s all part of building confidence, becoming a more adaptable dancer, and getting to know the community!</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-3"} aria-expanded={"false"} aria-controls={"q-3"}>What should I wear, and do I need dance shoes?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-3"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Wear something comfortable that lets you move freely. Dance shoes aren’t necessary to get started—comfortable shoes that stay securely on your feet and allow you to turn easily will do.</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-4"} aria-expanded={"false"} aria-controls={"q-4"}>How do I know which class level is right for me?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-4"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>If you’ve never danced before, our Newcomer VIP class will guide you through the basics and help you feel ready to get started. If you’ve danced before but aren’t sure where you fit, just ask one of our instructors! We’re happy to do a quick assessment and help you find the group where you’ll learn the most.</p>
                        <p>Keep in mind that an instructor may ask you to move down a level during a lesson if you’re still building the skills needed for that class. This helps you strengthen your foundations, get more out of your learning, and keep both you and your dance partners safe.</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-5"} aria-expanded={"false"} aria-controls={"q-5"}>What’s the difference between drop-ins, packages, and flex passes?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-5"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Drop-ins give you paid entry to one evening’s lesson(s) and/or social, depending on the option you choose.</p>
                        <p>Our 6-week packages help you save by prepaying for six weeks of classes and socials. These sessions run in repeating six-week cycles, and your package applies to that specific session. Missed classes are your responsibility and don’t carry over.</p>
                        <p>Flex passes give you four entries for class(es) and/or socials, depending on your pass, and never expire! They’re a great option if you want to dance regularly but need more flexibility in your schedule.</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-6"} aria-expanded={"false"} aria-controls={"q-6"}>Who should I contact about payments, missed classes, or package questions?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-6"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Send us a message through our contact form, and we’ll help you sort it out! Include the class date or package you’re asking about, along with any relevant details, so we can assist you more easily. You can also stop by the front desk during our Tuesday or Thursday dance nights at the respective location to speak with us directly.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact form */}
        <section className={"position-relative pt-2 pt-lg-5 pb-5"}>
          <div className={"container position-relative zindex-5 pb-2 pb-md-4 pb-lg-5"}>
            <div className={"row justify-content-center text-center pt-xl-2 pb-4 mb-1 mb-lg-3"}>
              <div className={"col-xl-6 col-lg-7 col-md-8 col-sm-11"}>
                <h2 className={"mb-4"}>Message Us Through the Form Below</h2>
                <p className={"text-muted mb-0"}>Just fill in a few details about who you are and what you're interested in and we will get in touch as soon as possible through the email you provide.</p>
              </div>
            </div>
            <div className={"row justify-content-center"}>
              <div className={"col-lg-8 col-md-10"}>
                <form className={"row needs-validation"} noValidate>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"fn"} className={"form-label"}>First name</label>
                    <input type={"text"} id={"fn"} className={"form-control"} required />
                    <div className={"invalid-feedback"}>Please, enter your first name!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"ln"} className={"form-label"}>Last name</label>
                    <input type={"text"} id={"ln"} className={"form-control"} required />
                    <div className={"invalid-feedback"}>Please, enter your last name!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"email"} className={"form-label"}>Email address</label>
                    <input type={"email"} id={"email"} className={"form-control"} required />
                    <div className={"invalid-feedback"}>Please, provide a valid email address!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"phone"} className={"form-label"}>Phone</label>
                    <input type={"text"} id={"phone"} className={"form-control"} data-format={"{\"numericOnly\": true, \"delimiters\": [\"(\", \") \", \" \", \" \"], \"blocks\": [0, 3, 3, 4]}"} placeholder={"(___) ___ ____"} />
                  </div>
                  <div className={"col-12 mb-4"}>
                    <label htmlFor={"message"} className={"form-label"}>Message</label>
                    <textarea id={"message"} className={"form-control"} rows={4} required></textarea>
                    <div className={"invalid-feedback"}>Please, enter your message!</div>
                  </div>
                  <div className={"col-12 text-center pt-2 pt-md-3 pt-lg-4"}>
                    <button type={"submit"} className={"btn btn-primary shadow-primary btn-lg"}>Send message</button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* BG shape */}
          <div className={"position-absolute end-0 bottom-0 text-primary"}>
            <svg width={469} height={343} viewBox={"0 0 469 343"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}><path opacity={"0.08"} fillRule={"evenodd"} clipRule={"evenodd"} d={"M273.631 680.872C442.436 768.853 639.315 708.216 717.593 558.212C795.871 408.208 732.941 212.157 564.137 124.176C395.333 36.195 198.453 96.8326 120.175 246.836C41.8972 396.84 104.827 592.891 273.631 680.872ZM236.335 752.344C440.804 858.914 688.289 788.686 789.109 595.486C889.928 402.286 805.903 159.274 601.433 52.7043C396.964 -53.8654 149.479 16.3623 48.6595 209.562C-52.1598 402.762 31.8652 645.774 236.335 752.344Z"} fill={"currentColor"}></path><path opacity={"0.08"} fillRule={"evenodd"} clipRule={"evenodd"} d={"M298.401 633.404C434.98 704.59 598.31 656.971 664.332 530.451C730.355 403.932 675.946 242.827 539.367 171.642C402.787 100.457 239.458 148.076 173.435 274.595C107.413 401.114 161.822 562.219 298.401 633.404ZM288.455 652.464C434.545 728.606 611.369 678.429 683.403 540.391C755.437 402.353 695.402 228.725 549.312 152.583C403.222 76.4404 226.398 126.617 154.365 264.655C82.331 402.693 142.365 576.321 288.455 652.464Z"} fill={"currentColor"}></path></svg>
          </div>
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
