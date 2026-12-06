import { useRef, useState, type JSX } from 'react'
import { useNavigate } from 'react-router-dom'
import HomeNavbar from '../components/HomeNavbar.tsx'
import HomeFooter from '../components/HomeFooter.tsx'
import { useThemeEffects } from '../hooks/useThemeEffects'
import packageOptions from './packages.tsx'

import { useCart } from '../hooks/cartContext.ts'

const PACKAGES = packageOptions

function formatPrice(value: number) {
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(value)
}

export default function CustomCheckoutPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)

  const navigate = useNavigate() // Lets your code go to another route, or to navigate through browser history: navigate(-1)

  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleForm(event: any) {
    const { name, value } = event.currentTarget
    setFormData((prev) => ({
      ...prev, [name]: value
    })
    )
  }

  // MY CODE  
  const { items, addItems, decreaseItems } = useCart()

  const preCart = PACKAGES.filter((item) => items.some((cartItem) => { return item.no === cartItem.id }))
  const inCart = preCart.map((item) => {
    const matched = items.find((ticket) => item.no === ticket.id) || { quantity: 0 }
    return { ...item, total: item.price * matched.quantity, quantity: matched.quantity }
  })
  // .some is another array/dictionary function that works like filter but returns a condition instead of an array,
  // used in conjunction with .filter()

  const total = inCart.reduce((sum, item) => sum + item.total, 0)

  const handleSubmit = async (event: any) => {
    event.preventDefault()
    const form = event.currentTarget
    if (inCart.length === 0) {
      setError('Select at least one package to continue.')
      return
    }
    if (!form.checkValidity()) {
      form.classList.add('was-validated')
      return
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/stripe/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ items })
        }
      );

      if (!response.ok) {
        throw new Error("Unable to create checkout session.");
      }

      const data = await response.json();

      window.location.href = data.url; // THIS WILL REDIRECT THE USER TO THE RETURNED URL FROM session

    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div ref={rootRef}>

      <main className="page-wrapper">
        <HomeNavbar type="relative" />

        <section className="container mt-lg-3 mt-0 mb-5 pb-lg-3">
          <nav className="pt-4 mb-4" aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="/"><i className="bx bx-home-alt fs-lg me-1"></i>Home</a>
              </li>
              <li className="breadcrumb-item"><a href="/shop">Shop</a></li>
              <li className="breadcrumb-item active" aria-current="page">Checkout</li>
            </ol>
          </nav>

          <div className="row pb-2">
            <div className="col-lg-8">
              <h1 className="mb-0">Checkout</h1>
              <p className="fs-md text-muted mb-2">Double check your cart items, then complete the form to finish your order.</p>
            </div>
          </div>

          <form className="needs-validation" noValidate onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-lg-8 pb-4">
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-body p-4 p-md-5">
                    <h2 className="h4 mb-4">Your items</h2>
                    <div className="row g-3">
                      {inCart.map((item) => {
                        return (
                          <div className="col-md-6" key={item.id}>
                            <label
                              className={`card h-100 card-hover border border-primary shadow-sm`}
                              htmlFor={`package-${item.id}`}
                            >
                              <div className="card-body">
                                <div className="mb-0">

                                  <span className="form-check-label d-block ps-1">
                                    <span className="d-flex justify-content-between align-items-start gap-2">
                                      <span className="fw-semibold text-dark">{item.name}</span>
                                      <span className="text-primary fw-semibold">{formatPrice(item.price)}</span>
                                    </span>
                                    <span className="d-block fs-sm text-muted mt-1">{item.description}</span>
                                  </span>
                                  <div className="d-flex justify-content-between align-items-center mt-3">
                                    <div className="btn-group position-relative" role="group" aria-label="First group">
                                      <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => decreaseItems(item.no)}>-</button>
                                      <button type="button" className="btn btn-outline-secondary btn-sm disabled">{item.quantity}</button>
                                      <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => addItems(item.no, 1)}>+</button>
                                    </div>
                                    <div className="fw-semibold">
                                      <em>{item.day}</em>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </label>
                          </div>
                        )
                      })}
                      {inCart.length === 0 ? (
                        <div className="col-md-6">
                          <p className="text-muted mb-0">No items in cart. Head back to <a href="/shop">shop.</a></p>
                        </div>
                      ) : null}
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
                        <input className="form-control" id="checkout-first-name" name="firstName" type="text" placeholder="Alex" value={formData.firstName} onChange={handleForm} required />
                        <div className="invalid-feedback">Please enter your first name.</div>
                      </div>
                      <div className="col-sm-6">
                        <label className="form-label" htmlFor="checkout-last-name">Last name</label>
                        <input className="form-control" id="checkout-last-name" name="lastName" type="text" placeholder="Rivera" value={formData.lastName} onChange={handleForm} required />
                        <div className="invalid-feedback">Please enter your last name.</div>
                      </div>
                      <div className="col-sm-6">
                        <label className="form-label" htmlFor="checkout-email">Email</label>
                        <input className="form-control" id="checkout-email" name="email" type="email" placeholder="you@email.com" value={formData.email} onChange={handleForm} required />
                        <div className="invalid-feedback">Please enter a valid email.</div>
                      </div>
                      <div className="col-sm-6">
                        <label className="form-label" htmlFor="checkout-phone">Phone</label>
                        <input className="form-control" id="checkout-phone" name="phone" type="tel" placeholder="613-555-0100" value={formData.phone} onChange={handleForm} required />
                        <div className="invalid-feedback">Please enter your phone number.</div>
                      </div>
                      <div className="col-12">
                        <label className="form-label" htmlFor="checkout-notes">Notes <span className="text-muted fw-normal">(optional)</span></label>
                        <textarea className="form-control" id="checkout-notes" name="notes" rows={3} placeholder="Class level, preferred night, or anything we should know." value={formData.notes} onChange={handleForm}></textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="col-lg-4">
                <div className="card border-0 shadow-sm sticky-top" style={{ top: '6rem' }}>
                  <div className="card-body p-4">
                    <h2 className="h5 mb-4">Order summary</h2>
                    {inCart.length === 0 ? (
                      <p className="text-muted mb-4">No packages selected yet.</p>
                    ) : (
                      <ul className="list-unstyled mb-4">
                        {inCart.map((item) => (
                          <li className="d-flex justify-content-between align-items-start mb-3" key={item.id}>
                            <span>
                              <span className="d-block fw-medium text-dark">{item.name} <span className="fs-xs text-muted">x {item.quantity}</span></span>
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
                    <button type="submit" className="btn btn-primary btn-lg w-100" disabled={isSubmitting || !(inCart.length > 0)}>
                      {isSubmitting ? "Redirecting..." : "Complete checkout"}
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
