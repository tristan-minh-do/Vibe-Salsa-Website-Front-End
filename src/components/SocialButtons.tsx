import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/components/social-buttons.html. Original HTML was not modified. */
export default function SocialButtons(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      

        
    {/* Navbar */}
    <header className={"header navbar navbar-expand bg-light border-bottom border-light shadow fixed-top"} data-scroll-header={""}>
      <div className={"container-fluid pe-lg-4"}>
        <div className={"d-flex align-items-center"}>
          <a href={"typography.html"} className={"navbar-brand flex-shrink-0 py-1 py-lg-2"}>
            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
            Silicon
          </a>
          <span className={"badge bg-warning"}>UI Kit</span>
        </div>
        <div className={"d-flex align-items-center w-100"}>
          <ul className={"navbar-nav d-none d-lg-flex"} style={{ "paddingLeft": "11.75rem" }}>
            <li className={"nav-item"}>
              <a href={"../index.html"} className={"nav-link"}>
                <i className={"bx bx-desktop opacity-70 fs-lg me-1"}></i>
                 Live preview
              </a>
            </li>
            <li className={"nav-item"}>
              <a href={"../docs/getting-started.html"} className={"nav-link"}>
                <i className={"bx bx-file opacity-70 fs-lg me-1"}></i>
                 Documentation
              </a>
            </li>
          </ul>
          <button type={"button"} className={"navbar-toggler d-block d-lg-none ms-auto me-4"} data-bs-toggle={"offcanvas"} data-bs-target={"#componentsNav"} aria-controls={"componentsNav"} aria-label={"Toggle navigation"}>
            <span className={"navbar-toggler-icon"}></span>
          </button>
          <div className={"form-check form-switch mode-switch pe-lg-1 ms-lg-auto"} data-bs-toggle={"mode"}>
            <input type={"checkbox"} className={"form-check-input"} id={"theme-mode"} />
            <label className={"form-check-label d-none d-sm-block d-lg-none d-xl-block"} htmlFor={"theme-mode"}>Light</label>
            <label className={"form-check-label d-none d-sm-block d-lg-none d-xl-block"} htmlFor={"theme-mode"}>Dark</label>
          </div>
          <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary btn-sm fs-sm rounded ms-4 d-none d-lg-inline-flex"} target={"_blank"} rel={"noopener"}>
            <i className={"bx bx-cart fs-5 lh-1 me-1"}></i>
             Buy now
          </a>
        </div>
      </div>
    </header>


    {/* Main sidebar navigation */}
    <aside data-bs-theme={"dark"}>
      <div id={"componentsNav"} className={"offcanvas-lg offcanvas-start d-flex flex-column position-fixed top-0 start-0 vh-100 bg-dark border-end-lg"} style={{ "width": "21rem", "zIndex": "1045" }}>
        <div className={"offcanvas-header d-none d-lg-flex justify-content-start"}>
          <a href={"typography.html"} className={"navbar-brand text-dark d-none d-lg-flex py-0"}>
            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
            Silicon
          </a>
          <span className={"badge bg-warning d-none d-lg-inline-block"}>UI Kit</span>
        </div>
        <div className={"offcanvas-header d-block d-lg-none border-bottom"}>
          <div className={"d-flex align-items-center justify-content-between mb-3"}>
            <h5 className={"d-lg-none mb-0"}>Menu</h5>
            <button type={"button"} className={"btn-close d-lg-none"} data-bs-dismiss={"offcanvas"} data-bs-target={"#componentsNav"} aria-label={"Close"}></button>
          </div>
          <div className={"list-group list-group-flush mx-n4"}>
            <a href={"../index.html"} className={"list-group-item list-group-item-action d-flex align-items-center border-0 py-2 px-4"}>
              <i className={"bx bx-desktop fs-lg opacity-80 me-2"}></i>
              Preview
            </a>
            <a href={"../docs/getting-started.html"} className={"list-group-item list-group-item-action d-flex align-items-center border-0 py-2 px-4"}>
              <i className={"bx bx-file fs-lg opacity-80 me-2"}></i>
              Documentation
            </a>
          </div>
        </div>
        <div className={"offcanvas-body swiper scrollbar-hover overflow-hidden w-100 p-4"} data-swiper-options={"{\n          \"direction\": \"vertical\",\n          \"slidesPerView\": \"auto\",\n          \"freeMode\": true,\n          \"scrollbar\": {\n            \"el\": \".swiper-scrollbar\"\n          },\n          \"mousewheel\": true\n        }"}>
          <div className={"swiper-wrapper"}>
            <div className={"swiper-slide h-auto"}>
              <h3 className={"fs-lg"}>Content</h3>
              <div className={"list-group list-group-flush border-bottom pb-3 mb-4 mx-n4"}>
                <a href={"typography.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Typography</a>
                <a href={"https://boxicons.com/"} className={"list-group-item list-group-item-action border-0 py-2 px-4"} target={"_blank"} rel={"noopener"}>Icon font</a>
                <a href={"code.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Code</a>
                <a href={"images.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Images & figures</a>
                <a href={"tables.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tables</a>
              </div>
              <h3 className={"fs-lg"}>Components</h3>
              <div className={"list-group list-group-flush border-bottom pb-3 mb-4 mx-n4"}>
                <a href={"accordion.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Accordion</a>
                <a href={"alerts.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Alerts</a>
                <a href={"audio-player.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Audio player</a>
                <a href={"badges.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Badges</a>
                <a href={"blog-components.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Blog components</a>
                <a href={"breadcrumb.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Breadcrumb</a>
                <a href={"buttons.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Buttons</a>
                <a href={"button-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Button group</a>
                <a href={"cards.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Cards</a>
                <a href={"carousel.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Carousel (Slider)</a>
                <a href={"collapse.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Collapse</a>
                <a href={"dropdowns.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Dropdowns</a>
                <a href={"forms.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Forms</a>
                <a href={"gallery.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Gallery (Lightbox)</a>
                <a href={"image-comparison-slider.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Image comparison slider</a>
                <a href={"input-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Input group</a>
                <a href={"list-group.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>List group</a>
                <a href={"modal.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Modal</a>
                <a href={"navbar.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Navbar</a>
                <a href={"offcanvas.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Offcanvas</a>
                <a href={"pagination.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pagination</a>
                <a href={"parallax.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Parallax</a>
                <a href={"pills.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pills</a>
                <a href={"placeholders.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Placeholders</a>
                <a href={"popovers.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Popovers</a>
                <a href={"portfolio-components.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Portfolio components</a>
                <a href={"pricing.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Pricing</a>
                <a href={"progress-bars.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Progress bars</a>
                <a href={"social-buttons.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4 active"}>Social buttons</a>
                <a href={"spinners.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Spinners</a>
                <a href={"steps.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Steps</a>
                <a href={"tabs.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tabs</a>
                <a href={"team.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Team</a>
                <a href={"testimonials.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Testimonials / reviews</a>
                <a href={"toasts.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Toasts</a>
                <a href={"tooltips.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Tooltips</a>
                <a href={"video-popup.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Video popup</a>
              </div>
              <h3 className={"fs-lg"}>Utilities</h3>
              <div className={"list-group list-group-flush mx-n4 pb-2"}>
                <a href={"https://getbootstrap.com/docs/5.3/utilities/background/"} className={"list-group-item list-group-item-action border-0 py-2 px-4"} target={"_blank"} rel={"noopener"}>Bootstrap</a>
                <a href={"utilities.html"} className={"list-group-item list-group-item-action border-0 py-2 px-4"}>Silicon</a>
              </div>
            </div>
          </div>
          <div className={"swiper-scrollbar end-0"}></div>
        </div>
        <div className={"offcanvas-header border-top"}>
          <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary w-100"} target={"_blank"} rel={"noopener"}>
            <i className={"bx bx-cart fs-4 lh-1 me-1"}></i>
             Buy now
          </a>
        </div>
      </div>
    </aside>


    {/* Page container */}
    <main className={"docs-container pt-5"}>
      <div className={"container-fluid px-xxl-5 px-lg-4 pt-4 pt-lg-5 pb-2 pb-lg-4"}>
        
        {/* Page title */}
        <div className={"d-sm-flex align-items-end justify-content-between ps-lg-2 ps-xxl-0 mt-2 mt-lg-0 pt-4 mb-n3"}>
          <div className={"me-4"}>
            <h1 className={"pb-1"}>Social buttons</h1>
            <p className={"text-muted fs-lg mb-2"}>Display links to your social network accounts with social icon buttons.</p>
          </div>
          <span className={"badge bg-warning mb-2"}>Silicon component</span>
        </div>
        

        {/* Solid buttons */}
        <section id={"sb-solid"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Solid buttons</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview1"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview1"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html1"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html1"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview1"} role={"tabpanel"}>
              <div className={"d-flex flex-wrap"}>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook me-2 my-1"} aria-label={"Facebook"}>
                  <i className={"bx bxl-facebook"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter me-2 my-1"} aria-label={"Twitter"}>
                  <i className={"bx bxl-twitter"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram me-2 my-1"} aria-label={"Instagram"}>
                  <i className={"bx bxl-instagram"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-tiktok me-2 my-1"} aria-label={"TikTok"}>
                  <i className={"bx bxl-tiktok"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-youtube me-2 my-1"} aria-label={"YouTube"}>
                  <i className={"bx bxl-youtube"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin me-2 my-1"} aria-label={"LinkedIn"}>
                  <i className={"bx bxl-linkedin"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-pinterest me-2 my-1"} aria-label={"Piterest"}>
                  <i className={"bx bxl-pinterest-alt"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-behance me-2 my-1"} aria-label={"Behance"}>
                  <i className={"bx bxl-behance"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-dribbble me-2 my-1"} aria-label={"Dribbble"}>
                  <i className={"bx bxl-dribbble"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-vimeo me-2 my-1"} aria-label={"Vimeo"}>
                  <i className={"bx bxl-vimeo"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-reddit me-2 my-1"} aria-label={"Reddit"}>
                  <i className={"bx bxl-reddit"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-discord me-2 my-1"} aria-label={"Discord"}>
                  <i className={"bx bxl-discord-alt"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-slack me-2 my-1"} aria-label={"Slack"}>
                  <i className={"bx bxl-slack"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-telegram me-2 my-1"} aria-label={"Telegram"}>
                  <i className={"bx bxl-telegram"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-skype me-2 my-1"} aria-label={"Skype"}>
                  <i className={"bx bxl-skype"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-whatsapp me-2 my-1"} aria-label={"WhatsApp"}>
                  <i className={"bx bxl-whatsapp"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-messenger me-2 my-1"} aria-label={"Messenger"}>
                  <i className={"bx bxl-messenger"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-vk me-2 my-1"} aria-label={"VKontakte"}>
                  <i className={"bx bxl-vk"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-ok me-2 my-1"} aria-label={"Odnoklassniki"}>
                  <i className={"bx bxl-ok-ru"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-google me-2 my-1"} aria-label={"Google"}>
                  <i className={"bx bxl-google"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-tumblr me-2 my-1"} aria-label={"Tumblr"}>
                  <i className={"bx bxl-tumblr"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-medium me-2 my-1"} aria-label={"Medium"}>
                  <i className={"bx bxl-medium"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-snapchat me-2 my-1"} aria-label={"Snapchat"}>
                  <i className={"bx bxl-snapchat"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-blogger me-2 my-1"} aria-label={"Blogger"}>
                  <i className={"bx bxl-blogger"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-twitch me-2 my-1"} aria-label={"Twitch"}>
                  <i className={"bx bxl-twitch"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-flickr me-2 my-1"} aria-label={"Flickr"}>
                  <i className={"bx bxl-flickr"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-stack-overflow me-2 my-1"} aria-label={"Stack Overflow"}>
                  <i className={"bx bxl-stack-overflow"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-github me-2 my-1"} aria-label={"GitHub"}>
                  <i className={"bx bxl-github"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-gitlab me-2 my-1"} aria-label={"GitLab"}>
                  <i className={"bx bxl-gitlab"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-codepen me-2 my-1"} aria-label={"CodePen"}>
                  <i className={"bx bxl-codepen"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-dropbox me-2 my-1"} aria-label={"Dropbox"}>
                  <i className={"bx bxl-dropbox"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-zoom me-2 my-1"} aria-label={"Zoom"}>
                  <i className={"bx bxl-zoom"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-steam me-2 my-1"} aria-label={"Steam"}>
                  <i className={"bx bxl-steam"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-patreon me-2 my-1"} aria-label={"Patreon"}>
                  <i className={"bx bxl-patreon"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-product-hunt me-2 my-1"} aria-label={"Product Hunt"}>
                  <i className={"bx bxl-product-hunt"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-kickstarter me-2 my-1"} aria-label={"Kickstarter"}>
                  <i className={"bx bxl-kickstarter"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-airbnb me-2 my-1"} aria-label={"Airbnb"}>
                  <i className={"bx bxl-airbnb"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-foursquare me-2 my-1"} aria-label={"Foursquare"}>
                  <i className={"bx bxl-foursquare"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-trip-advisor my-1"} aria-label={"TripAdvisor"}>
                  <i className={"bx bxl-trip-advisor"}></i>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html1"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Facebook -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-facebook\" aria-label=\"Facebook\">\n  <i class=\"bx bxl-facebook\"></i>\n</a>\n\n<!-- Twitter -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-twitter\" aria-label=\"Twitter\">\n  <i class=\"bx bxl-twitter\"></i>\n</a>\n\n<!-- Instagram -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-instagram\" aria-label=\"Instagram\">\n  <i class=\"bx bxl-instagram\"></i>\n</a>\n\n<!-- TikTok -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-tiktok\" aria-label=\"TikTok\">\n  <i class=\"bx bxl-tiktok\"></i>\n</a>\n\n<!-- YouTube -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-youtube\" aria-label=\"YouTube\">\n  <i class=\"bx bxl-youtube\"></i>\n</a>\n\n<!-- LinkedIn -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-linkedin\" aria-label=\"LinkedIn\">\n  <i class=\"bx bxl-linkedin\"></i>\n</a>\n\n<!-- Pinterest -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-pinterest\" aria-label=\"Pinterest\">\n  <i class=\"bx bxl-pinterest-alt\"></i>\n</a>\n\n<!-- Behance -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-behance\" aria-label=\"Behance\">\n  <i class=\"bx bxl-behance\"></i>\n</a>\n\n<!-- Dribbble -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-dribbble\" aria-label=\"Dribbble\">\n  <i class=\"bx bxl-dribbble\"></i>\n</a>\n\n<!-- Vimeo -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-vimeo\" aria-label=\"Vimeo\">\n  <i class=\"bx bxl-vimeo\"></i>\n</a>\n\n<!-- Reddit -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-reddit\" aria-label=\"Reddit\">\n  <i class=\"bx bxl-reddit\"></i>\n</a>\n\n<!-- Discord -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-discord\" aria-label=\"Discord\">\n  <i class=\"bx bxl-discord-alt\"></i>\n</a>\n\n<!-- Slack -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-slack\" aria-label=\"Slack\">\n  <i class=\"bx bxl-slack\"></i>\n</a>\n\n<!-- Telegram -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-telegram\" aria-label=\"Telegram\">\n  <i class=\"bx bxl-telegram\"></i>\n</a>\n\n<!-- Skype -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-skype\" aria-label=\"Skype\">\n  <i class=\"bx bxl-skype\"></i>\n</a>\n\n<!-- WhatsApp -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-whatsapp\" aria-label=\"WhatsApp\">\n  <i class=\"bx bxl-whatsapp\"></i>\n</a>\n\n<!-- Messenger -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-messenger\" aria-label=\"Messenger\">\n  <i class=\"bx bxl-messenger\"></i>\n</a>\n\n<!-- VKontakte -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-vk\" aria-label=\"VKontakte\">\n  <i class=\"bx bxl-vk\"></i>\n</a>\n\n<!-- Odnoklassniki -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-ok\" aria-label=\"Odnoklassniki\">\n  <i class=\"bx bxl-ok-ru\"></i>\n</a>\n\n<!-- Google -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-google\" aria-label=\"Google\">\n  <i class=\"bx bxl-google\"></i>\n</a>\n\n<!-- Tumblr -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-tumblr\" aria-label=\"Tumblr\">\n  <i class=\"bx bxl-tumblr\"></i>\n</a>\n\n<!-- Medium -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-medium\" aria-label=\"Medium\">\n  <i class=\"bx bxl-medium\"></i>\n</a>\n\n<!-- Snapchat -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-snapchat\" aria-label=\"Snapchat\">\n  <i class=\"bx bxl-snapchat\"></i>\n</a>\n\n<!-- Blogger -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-blogger\" aria-label=\"Blogger\">\n  <i class=\"bx bxl-blogger\"></i>\n</a>\n\n<!-- Twitch -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-twitch\" aria-label=\"Twitch\">\n  <i class=\"bx bxl-twitch\"></i>\n</a>\n\n<!-- Flickr -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-flickr\" aria-label=\"Flickr\">\n  <i class=\"bx bxl-flickr\"></i>\n</a>\n\n<!-- Stack Overflow -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-stack-overflow\" aria-label=\"Stack Overflow\">\n  <i class=\"bx bxl-stack-overflow\"></i>\n</a>\n\n<!-- GitHub -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-github\" aria-label=\"GitHub\">\n  <i class=\"bx bxl-github\"></i>\n</a>\n\n<!-- GitLab -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-gitlab\" aria-label=\"GitLab\">\n  <i class=\"bx bxl-gitlab\"></i>\n</a>\n\n<!-- CodePen -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-codepen\" aria-label=\"CodePen\">\n  <i class=\"bx bxl-codepen\"></i>\n</a>\n\n<!-- Dropbox -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-dropbox\" aria-label=\"Dropbox\">\n  <i class=\"bx bxl-dropbox\"></i>\n</a>\n\n<!-- Zoom -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-zoom\" aria-label=\"Zoom\">\n  <i class=\"bx bxl-zoom\"></i>\n</a>\n\n<!-- Steam -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-steam\" aria-label=\"Steam\">\n  <i class=\"bx bxl-steam\"></i>\n</a>\n\n<!-- Patreon -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-patreon\" aria-label=\"Patreon\">\n  <i class=\"bx bxl-patreon\"></i>\n</a>\n\n<!-- Product Hunt -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-product-hunt\" aria-label=\"Product Hunt\">\n  <i class=\"bx bxl-product-hunt\"></i>\n</a>\n\n<!-- Kickstarter -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-kickstarter\" aria-label=\"Kickstarter\">\n  <i class=\"bx bxl-kickstarter\"></i>\n</a>\n\n<!-- Airbnb -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-airbnb\" aria-label=\"Airbnb\">\n  <i class=\"bx bxl-airbnb\"></i>\n</a>\n\n<!-- Foursquare -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-foursquare\" aria-label=\"Foursquare\">\n  <i class=\"bx bxl-foursquare\"></i>\n</a>\n\n<!-- TripAdvisor -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-trip-advisor\" aria-label=\"TripAdvisor\">\n  <i class=\"bx bxl-trip-advisor\"></i>\n</a>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Outline buttons */}
        <section id={"sb-outline"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Outline buttons</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview2"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview2"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html2"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html2"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview2"} role={"tabpanel"}>
              <div className={"d-flex flex-wrap"}>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-facebook me-2 my-1"} aria-label={"Facebook"}>
                  <i className={"bx bxl-facebook"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-twitter me-2 my-1"} aria-label={"Twitter"}>
                  <i className={"bx bxl-twitter"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-instagram me-2 my-1"} aria-label={"Instagram"}>
                  <i className={"bx bxl-instagram"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-tiktok me-2 my-1"} aria-label={"TikTok"}>
                  <i className={"bx bxl-tiktok"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-youtube me-2 my-1"} aria-label={"YouTube"}>
                  <i className={"bx bxl-youtube"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-linkedin me-2 my-1"} aria-label={"LinkedIn"}>
                  <i className={"bx bxl-linkedin"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-pinterest me-2 my-1"} aria-label={"Pinterest"}>
                  <i className={"bx bxl-pinterest-alt"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-behance me-2 my-1"} aria-label={"Behance"}>
                  <i className={"bx bxl-behance"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-dribbble me-2 my-1"} aria-label={"Dribbble"}>
                  <i className={"bx bxl-dribbble"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-vimeo me-2 my-1"} aria-label={"Vimeo"}>
                  <i className={"bx bxl-vimeo"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-reddit me-2 my-1"} aria-label={"Reddit"}>
                  <i className={"bx bxl-reddit"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-discord me-2 my-1"} aria-label={"Discord"}>
                  <i className={"bx bxl-discord-alt"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-slack me-2 my-1"} aria-label={"Slack"}>
                  <i className={"bx bxl-slack"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-telegram me-2 my-1"} aria-label={"Telegram"}>
                  <i className={"bx bxl-telegram"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-skype me-2 my-1"} aria-label={"Skype"}>
                  <i className={"bx bxl-skype"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-whatsapp me-2 my-1"} aria-label={"WhatsApp"}>
                  <i className={"bx bxl-whatsapp"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-messenger me-2 my-1"} aria-label={"Messenger"}>
                  <i className={"bx bxl-messenger"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-vk me-2 my-1"} aria-label={"VKontakte"}>
                  <i className={"bx bxl-vk"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-ok me-2 my-1"} aria-label={"Odnoklassniki"}>
                  <i className={"bx bxl-ok-ru"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-google me-2 my-1"} aria-label={"Google"}>
                  <i className={"bx bxl-google"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-tumblr me-2 my-1"} aria-label={"Tumblr"}>
                  <i className={"bx bxl-tumblr"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-medium me-2 my-1"} aria-label={"Medium"}>
                  <i className={"bx bxl-medium"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-snapchat me-2 my-1"} aria-label={"Snapchat"}>
                  <i className={"bx bxl-snapchat"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-blogger me-2 my-1"} aria-label={"Blogger"}>
                  <i className={"bx bxl-blogger"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-twitch me-2 my-1"} aria-label={"Twitch"}>
                  <i className={"bx bxl-twitch"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-flickr me-2 my-1"} aria-label={"Flickr"}>
                  <i className={"bx bxl-flickr"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-stack-overflow me-2 my-1"} aria-label={"Stack Overflow"}>
                  <i className={"bx bxl-stack-overflow"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-github me-2 my-1"} aria-label={"GitHub"}>
                  <i className={"bx bxl-github"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-gitlab me-2 my-1"} aria-label={"GitLab"}>
                  <i className={"bx bxl-gitlab"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-codepen me-2 my-1"} aria-label={"CodePen"}>
                  <i className={"bx bxl-codepen"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-dropbox me-2 my-1"} aria-label={"Dropbox"}>
                  <i className={"bx bxl-dropbox"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-zoom me-2 my-1"} aria-label={"Zoom"}>
                  <i className={"bx bxl-zoom"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-steam me-2 my-1"} aria-label={"Steam"}>
                  <i className={"bx bxl-steam"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-patreon me-2 my-1"} aria-label={"Patreon"}>
                  <i className={"bx bxl-patreon"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-product-hunt me-2 my-1"} aria-label={"Product Hunt"}>
                  <i className={"bx bxl-product-hunt"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-kickstarter me-2 my-1"} aria-label={"Kickstarter"}>
                  <i className={"bx bxl-kickstarter"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-airbnb me-2 my-1"} aria-label={"Airbnb"}>
                  <i className={"bx bxl-airbnb"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-foursquare me-2 my-1"} aria-label={"Foursquare"}>
                  <i className={"bx bxl-foursquare"}></i>
                </a>
                <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-trip-advisor my-1"} aria-label={"TripAdvisor"}>
                  <i className={"bx bxl-trip-advisor"}></i>
                </a>
              </div>
            </div>
            <div className={"tab-pane fade"} id={"html2"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Facebook -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-facebook\" aria-label=\"Facebook\">\n  <i class=\"bx bxl-facebook\"></i>\n</a>\n\n<!-- Twitter -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-twitter\" aria-label=\"Twitter\">\n  <i class=\"bx bxl-twitter\"></i>\n</a>\n\n<!-- Instagram -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-instagram\" aria-label=\"Instagram\">\n  <i class=\"bx bxl-instagram\"></i>\n</a>\n\n<!-- TikTok -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-tiktok\" aria-label=\"TikTok\">\n  <i class=\"bx bxl-tiktok\"></i>\n</a>\n\n<!-- YouTube -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-youtube\" aria-label=\"YouTube\">\n  <i class=\"bx bxl-youtube\"></i>\n</a>\n\n<!-- LinkedIn -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-linkedin\" aria-label=\"LinkedIn\">\n  <i class=\"bx bxl-linkedin\"></i>\n</a>\n\n<!-- Pinterest -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-pinterest\" aria-label=\"Pinterest\">\n  <i class=\"bx bxl-pinterest-alt\"></i>\n</a>\n\n<!-- Behance -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-behance\" aria-label=\"Behance\">\n  <i class=\"bx bxl-behance\"></i>\n</a>\n\n<!-- Dribbble -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-dribbble\" aria-label=\"Dribbble\">\n  <i class=\"bx bxl-dribbble\"></i>\n</a>\n\n<!-- Vimeo -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-vimeo\" aria-label=\"Vimeo\">\n  <i class=\"bx bxl-vimeo\"></i>\n</a>\n\n<!-- Reddit -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-reddit\" aria-label=\"Reddit\">\n  <i class=\"bx bxl-reddit\"></i>\n</a>\n\n<!-- Discord -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-discord\" aria-label=\"Discord\">\n  <i class=\"bx bxl-discord-alt\"></i>\n</a>\n\n<!-- Slack -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-slack\" aria-label=\"Slack\">\n  <i class=\"bx bxl-slack\"></i>\n</a>\n\n<!-- Telegram -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-telegram\" aria-label=\"Telegram\">\n  <i class=\"bx bxl-telegram\"></i>\n</a>\n\n<!-- Skype -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-skype\" aria-label=\"Skype\">\n  <i class=\"bx bxl-skype\"></i>\n</a>\n\n<!-- WhatsApp -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-whatsapp\" aria-label=\"WhatsApp\">\n  <i class=\"bx bxl-whatsapp\"></i>\n</a>\n\n<!-- Messenger -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-messenger\" aria-label=\"Messenger\">\n  <i class=\"bx bxl-messenger\"></i>\n</a>\n\n<!-- VKontakte -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-vk\" aria-label=\"VKontakte\">\n  <i class=\"bx bxl-vk\"></i>\n</a>\n\n<!-- Odnoklassniki -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-ok\" aria-label=\"Odnoklassniki\">\n  <i class=\"bx bxl-ok-ru\"></i>\n</a>\n\n<!-- Google -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-google\" aria-label=\"Google\">\n  <i class=\"bx bxl-google\"></i>\n</a>\n\n<!-- Tumblr -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-tumblr\" aria-label=\"Tumblr\">\n  <i class=\"bx bxl-tumblr\"></i>\n</a>\n\n<!-- Medium -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-medium\" aria-label=\"Medium\">\n  <i class=\"bx bxl-medium\"></i>\n</a>\n\n<!-- Snapchat -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-snapchat\" aria-label=\"Snapchat\">\n  <i class=\"bx bxl-snapchat\"></i>\n</a>\n\n<!-- Blogger -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-blogger\" aria-label=\"Blogger\">\n  <i class=\"bx bxl-blogger\"></i>\n</a>\n\n<!-- Twitch -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-twitch\" aria-label=\"Twitch\">\n  <i class=\"bx bxl-twitch\"></i>\n</a>\n\n<!-- Flickr -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-flickr\" aria-label=\"Flickr\">\n  <i class=\"bx bxl-flickr\"></i>\n</a>\n\n<!-- Stack Overflow -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-stack-overflow\" aria-label=\"Stack Overflow\">\n  <i class=\"bx bxl-stack-overflow\"></i>\n</a>\n\n<!-- GitHub -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-github\" aria-label=\"GitHub\">\n  <i class=\"bx bxl-github\"></i>\n</a>\n\n<!-- GitLab -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-gitlab\" aria-label=\"GitLab\">\n  <i class=\"bx bxl-gitlab\"></i>\n</a>\n\n<!-- CodePen -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-codepen\" aria-label=\"CodePen\">\n  <i class=\"bx bxl-codepen\"></i>\n</a>\n\n<!-- Dropbox -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-dropbox\" aria-label=\"Dropbox\">\n  <i class=\"bx bxl-dropbox\"></i>\n</a>\n\n<!-- Zoom -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-zoom\" aria-label=\"Zoom\">\n  <i class=\"bx bxl-zoom\"></i>\n</a>\n\n<!-- Steam -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-steam\" aria-label=\"Steam\">\n  <i class=\"bx bxl-steam\"></i>\n</a>\n\n<!-- Patreon -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-patreon\" aria-label=\"Patreon\">\n  <i class=\"bx bxl-patreon\"></i>\n</a>\n\n<!-- Product Hunt -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-product-hunt\" aria-label=\"Product Hunt\">\n  <i class=\"bx bxl-product-hunt\"></i>\n</a>\n\n<!-- Kickstarter -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-kickstarter\" aria-label=\"Kickstarter\">\n  <i class=\"bx bxl-kickstarter\"></i>\n</a>\n\n<!-- Airbnb -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-airbnb\" aria-label=\"Airbnb\">\n  <i class=\"bx bxl-airbnb\"></i>\n</a>\n\n<!-- Foursquare -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-foursquare\" aria-label=\"Foursquare\">\n  <i class=\"bx bxl-foursquare\"></i>\n</a>\n\n<!-- TripAdvisor -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-trip-advisor\" aria-label=\"TripAdvisor\">\n  <i class=\"bx bxl-trip-advisor\"></i>\n</a>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Shape */}
        <section id={"sb-shape"} className={"border-bottom py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Shape</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview3"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview3"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html3"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html3"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview3"} role={"tabpanel"}>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-dribbble rounded-0 me-2 my-1"} aria-label={"Dribbble"}>
                <i className={"bx bxl-dribbble"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-dribbble me-2 my-1"} aria-label={"Dribbble"}>
                <i className={"bx bxl-dribbble"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-dribbble rounded-circle my-1"} aria-label={"Dribbble"}>
                <i className={"bx bxl-dribbble"}></i>
              </a>
              <div className={"pt-2"}></div>
              <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-skype rounded-0 me-2 my-1"} aria-label={"Skype"}>
                <i className={"bx bxl-skype"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-skype me-2 my-1"} aria-label={"Skype"}>
                <i className={"bx bxl-skype"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-skype rounded-circle my-1"} aria-label={"Skype"}>
                <i className={"bx bxl-skype"}></i>
              </a>
            </div>
            <div className={"tab-pane fade"} id={"html3"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Solid square button -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-dribbble rounded-0\" aria-label=\"Dribbble\">\n  <i class=\"bx bxl-dribbble\"></i>\n</a>\n\n<!-- Solid rounded button -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-dribbble\" aria-label=\"Dribbble\">\n  <i class=\"bx bxl-dribbble\"></i>\n</a>\n\n<!-- Solid circle button -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-dribbble rounded-circle\" aria-label=\"Dribbble\">\n  <i class=\"bx bxl-dribbble\"></i>\n</a>\n\n<!-- Outline square button -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-skype rounded-0\" aria-label=\"Skype\">\n  <i class=\"bx bxl-skype\"></i>\n</a>\n\n<!-- Outline rounded button -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-skype\" aria-label=\"Skype\">\n  <i class=\"bx bxl-skype\"></i>\n</a>\n\n<!-- Outline circle button -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-skype rounded-circle\" aria-label=\"Skype\">\n  <i class=\"bx bxl-skype\"></i>\n</a>"}</code></pre>
            </div>
          </div>
        </section>


        {/* Sizing */}
        <section id={"sb-sizing"} className={"py-5 ps-lg-2 ps-xxl-0"}>
          <h2 className={"h4"}>Sizing</h2>
          <div className={"d-table"}>
            <ul className={"nav nav-tabs-alt"} role={"tablist"}>
              <li className={"nav-item"}>
                <a className={"nav-link active"} href={"#preview4"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"preview4"} aria-selected={"true"}>
                  <i className={"bx bx-show-alt fs-base opacity-70 me-2"}></i>
                  Preview
                </a>
              </li>
              <li className={"nav-item"}>
                <a className={"nav-link"} href={"#html4"} data-bs-toggle={"tab"} role={"tab"} aria-controls={"html4"} aria-selected={"false"}>
                  <i className={"bx bx-code-alt fs-base opacity-70 me-2"}></i>
                  HTML
                </a>
              </li>
            </ul>
          </div>
          <div className={"tab-content pt-1"}>
            <div className={"tab-pane fade show active"} id={"preview4"} role={"tabpanel"}>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-lg me-2 my-1"} aria-label={"LinkedIn"}>
                <i className={"bx bxl-linkedin"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin me-2 my-1"} aria-label={"LinkedIn"}>
                <i className={"bx bxl-linkedin"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm my-1"} aria-label={"LinkedIn"}>
                <i className={"bx bxl-linkedin"}></i>
              </a>
              <div className={"pt-2"}></div>
              <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-twitch btn-lg me-2 my-1"} aria-label={"Twitch"}>
                <i className={"bx bxl-twitch"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-twitch me-2 my-1"} aria-label={"Twitch"}>
                <i className={"bx bxl-twitch"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-outline-secondary btn-twitch btn-sm my-1"} aria-label={"Twitch"}>
                <i className={"bx bxl-twitch"}></i>
              </a>
            </div>
            <div className={"tab-pane fade"} id={"html4"} role={"tabpanel"}>
              <pre className={"line-numbers"}><code className={"lang-html"}>{"<!-- Large solid button -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-linkedin btn-lg\" aria-label=\"LinkedIn\">\n  <i class=\"bx bxl-linkedin\"></i>\n</a>\n  \n<!-- Regular solid button -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-linkedin\" aria-label=\"LinkedIn\">\n  <i class=\"bx bxl-linkedin\"></i>\n</a>\n\n<!-- Small solid button -->\n<a href=\"#\" class=\"btn btn-icon btn-secondary btn-linkedin btn-sm\" aria-label=\"LinkedIn\">\n  <i class=\"bx bxl-linkedin\"></i>\n</a>\n\n<!-- Large outline button -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-twitch btn-lg\" aria-label=\"Twitch\">\n  <i class=\"bx bxl-twitch\"></i>\n</a>\n\n<!-- Regular outline button -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-twitch\" aria-label=\"Twitch\">\n  <i class=\"bx bxl-twitch\"></i>\n</a>\n\n<!-- Small outline button -->\n<a href=\"#\" class=\"btn btn-icon btn-outline-secondary btn-twitch btn-sm\" aria-label=\"Twitch\">\n  <i class=\"bx bxl-twitch\"></i>\n</a>"}</code></pre>
            </div>
          </div>
        </section>
      </div>
    </main>


    {/* Jump to anchor navigation */}
    <aside id={"jumpToNav"} className={"side-nav side-nav-end d-none d-xxl-block position-fixed top-0 end-0 vh-100 py-5"} style={{ "width": "20rem" }}>
      <h3 className={"fs-lg mt-5 pt-5"}>Jump to</h3>
      <ul className={"nav"}>
        <li className={"nav-item"}>
          <a href={"#sb-solid"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Solid buttons</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#sb-outline"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Outline buttons</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#sb-shape"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Shape</a>
        </li>
        <li className={"nav-item"}>
          <a href={"#sb-sizing"} className={"nav-link"} data-scroll={""} data-scroll-offset={"-6"}>Sizing</a>
        </li>
      </ul>
    </aside>


    {/* Back to top button */}
    <a href={"#top"} className={"btn-scroll-top"} data-scroll={""}>
      <span className={"btn-scroll-top-tooltip text-muted fs-sm me-2"}>Top</span>
      <i className={"btn-scroll-top-icon bx bx-chevron-up"}></i>
    </a>


    {/* Vendor Scripts */}
    
    
    
    
    
    
    

    {/* Main Theme Script */}
    
  


    </div>
  )
}
