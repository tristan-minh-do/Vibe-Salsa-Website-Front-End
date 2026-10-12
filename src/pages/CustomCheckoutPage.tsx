import { useMemo, useRef, useState, type FormEvent, type JSX } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import HomeNavbar from '../components/HomeNavbar.tsx'
import HomeFooter from '../components/HomeFooter.tsx'
import { useThemeEffects } from '../hooks/useThemeEffects'

type PackageOption = {
  id: string
  name: string
  description: string
  price: number
}

const PACKAGES: PackageOption[] = [
  { id: 'drop-in', name: 'Drop-In Class', description: 'One salsa or bachata class.', price: 20 },
  { id: 'flex-pass', name: 'Flex Pass', description: '10 classes to use any Tuesday or Thursday.', price: 160 },
  { id: 'session-pass', name: 'Session Pass', description: 'Full session of group classes.', price: 180 },
  { id: 'private', name: 'Private Class', description: 'One-hour private lesson.', price: 80 },
  { id: 'academy', name: 'Vibe Academy', description: 'Structured academy program.', price: 250 },
]

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(value)
}

export default function CustomCheckoutPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    const requested = searchParams.getAll('package')
    const valid = requested.filter((id) => PACKAGES.some((item) => item.id === id))
    return valid.length > 0 ? valid : ['drop-in']
  })
  const [error, setError] = useState('')

  const selectedPackages = useMemo(
    () => PACKAGES.filter((item) => selectedIds.includes(item.id)),
    [selectedIds],
  )
  const total = selectedPackages.reduce((sum, item) => sum + item.price, 0)

  const togglePackage = (id: string) => {
    setError('')
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (selectedIds.length === 0) {
      setError('Select at least one package to continue.')
      return
    }
    if (!form.checkValidity()) {
      form.classList.add('was-validated')
      return
    }
    navigate('/purchases')
  }

  return (
    <div ref={rootRef}>
      <main className="page-wrapper">
        <HomeNavbar />

        <section className="container pt-5 mt-5 mb-5 pb-lg-3">
          <nav className="pt-4 mb-4" aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="/"><i className="bx bx-home-alt fs-lg me-1"></i>Home</a>
              </li>
              <li className="breadcrumb-item"><a href="/prices">Prices</a></li>
              <li className="breadcrumb-item active" aria-current="page">Checkout</li>
            </ol>
          </nav>

          <div className="row pb-2">
            <div className="col-lg-8">
              <h1 className="h2 mb-2">Checkout</h1>
              <p className="fs-lg text-muted mb-4">Select the packages you want, then complete the form to finish your order.</p>
            </div>
          </div>

          <form className="needs-validation" noValidate onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-lg-8 pb-4">
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-body p-4 p-md-5">
                    <h2 className="h4 mb-4">Choose packages</h2>
                    <div className="row g-3">
                      {PACKAGES.map((item) => {
                        const checked = selectedIds.includes(item.id)
                        return (
                          <div className="col-md-6" key={item.id}>
                            <label
                              className={`card h-100 card-hover border ${checked ? 'border-primary shadow-sm' : ''}`}
                              htmlFor={`package-${item.id}`}
                            >
                              <div className="card-body">
                                <div className="form-check mb-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id={`package-${item.id}`}
                                    checked={checked}
                                    onChange={() => togglePackage(item.id)}
                                  />
                                  <span className="form-check-label d-block ps-1">
                                    <span className="d-flex justify-content-between align-items-start gap-2">
                                      <span className="fw-semibold text-dark">{item.name}</span>
                                      <span className="text-primary fw-semibold">{formatPrice(item.price)}</span>
                                    </span>
                                    <span className="d-block fs-sm text-muted mt-1">{item.description}</span>
                                  </span>
                                </div>
                              </div>
                            </label>
                          </div>
                        )
                      })}
                    </div>
                    {error ? <p className="text-danger fs-sm mt-3 mb-0">{error}</p> : null}
                  </div>
                </div>

                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4 p-md-5">
                    <h2 className="h4 mb-4">Your details</h2>
                    <div className="row g-4">
                      <div className="col-sm-6">
                        <label className="form-label" htmlFor="checkout-first-name">First name</label>
                        <input className="form-control" id="checkout-first-name" name="firstName" type="text" placeholder="Alex" required />
                        <div className="invalid-feedback">Please enter your first name.</div>
                      </div>
                      <div className="col-sm-6">
                        <label className="form-label" htmlFor="checkout-last-name">Last name</label>
                        <input className="form-control" id="checkout-last-name" name="lastName" type="text" placeholder="Rivera" required />
                        <div className="invalid-feedback">Please enter your last name.</div>
                      </div>
                      <div className="col-sm-6">
                        <label className="form-label" htmlFor="checkout-email">Email</label>
                        <input className="form-control" id="checkout-email" name="email" type="email" placeholder="you@email.com" required />
                        <div className="invalid-feedback">Please enter a valid email.</div>
                      </div>
                      <div className="col-sm-6">
                        <label className="form-label" htmlFor="checkout-phone">Phone</label>
                        <input className="form-control" id="checkout-phone" name="phone" type="tel" placeholder="613-555-0100" required />
                        <div className="invalid-feedback">Please enter your phone number.</div>
                      </div>
                      <div className="col-12">
                        <label className="form-label" htmlFor="checkout-notes">Notes <span className="text-muted fw-normal">(optional)</span></label>
                        <textarea className="form-control" id="checkout-notes" name="notes" rows={3} placeholder="Class level, preferred night, or anything we should know."></textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="col-lg-4">
                <div className="card border-0 shadow-sm sticky-top" style={{ top: '6rem' }}>
                  <div className="card-body p-4">
                    <h2 className="h5 mb-4">Order summary</h2>
                    {selectedPackages.length === 0 ? (
                      <p className="text-muted mb-4">No packages selected yet.</p>
                    ) : (
                      <ul className="list-unstyled mb-4">
                        {selectedPackages.map((item) => (
                          <li className="d-flex justify-content-between align-items-start mb-3" key={item.id}>
                            <span>
                              <span className="d-block fw-medium text-dark">{item.name}</span>
                              <span className="fs-sm text-muted">{item.description}</span>
                            </span>
                            <span className="ms-3 fw-medium">{formatPrice(item.price)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="d-flex justify-content-between border-top pt-3 mb-4">
                      <span className="fw-semibold">Total</span>
                      <span className="h5 mb-0">{formatPrice(total)}</span>
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg w-100" disabled={selectedPackages.length === 0}>
                      Complete checkout
                    </button>
                    <p className="fs-sm text-muted text-center mt-3 mb-0">
                      After you submit, you will be taken to your purchases.
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </form>
        </section>
      </main>

      <HomeFooter />

      <a href="#top" className="btn-scroll-top" data-scroll="">
        <span className="btn-scroll-top-tooltip text-muted fs-sm me-2">Top</span>
        <i className="btn-scroll-top-icon bx bx-chevron-up"></i>
      </a>
    </div>
  )
}
