import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HtmlNavigation } from './components/HtmlNavigation'
import {
  AboutPage,
  AcademyPage,
  AccountEventsPage,
  AdminAnalyticsPage,
  AdminDashboardPage,
  AdminLoginPage,
  AdminSigninPage,
  AdminTablesPage,
  CalendarPage,
  ContactPage,
  CustomCheckoutPage,
  ErrorPage,
  EventPage,
  EventsPage,
  FormContactPage,
  HomePage,
  LoginPage,
  PackagesPage,
  ShopPage,
  ProfilePage,
  PurchasesPage,
  RegisterPage,
  ServicesPage,
  SettingsPage,
  SigninPage,
} from './pages/index.ts'
import { useState, useEffect } from 'react'
import { getCart } from './hooks/useThemeEffects'

import { CartItemsProvider } from './hooks/cartContext.ts'



function App() {
  var cartItems = getCart()
  console.log(cartItems)

  const [items, changeItems] = useState(cartItems)

  function setItems(id: number, amount: number) {
    changeItems((currentItems: any) =>
      currentItems.map((item: any) =>
        item.id === id ? { ...item, quantity: amount } : item))
  }

  function addItems(id: number, amount: number) {
    changeItems((currentItems: any) => {
      const check = currentItems.filter((item: any) => item.id === id)
      if (check.length === 0) {
        return [...currentItems, { id, quantity: amount }]
      }
      return currentItems.map((item: any) =>
        item.id === id ? { ...item, quantity: item.quantity + amount } : item)
    })
  }

  function decreaseItems(id: number) {
    changeItems((currentItems: any) => {
      var itemToDecrease = currentItems.find((item: any) => item.id === id)
      if (!itemToDecrease) {
        return currentItems;
      }
      if (itemToDecrease.quantity === 1) {
        return currentItems.filter((item: any) => item.id !== id)
      } else if (itemToDecrease.quantity > 1) {
        return currentItems.map((item: any) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      }

    })
  }

  function deleteItems(id: number) {
    changeItems((currentItems: any) => currentItems.filter((item: any) => item.id !== id))
  }

  useEffect(() => {
    changeItems(getCart())
  }, [])

  useEffect(() => {
    localStorage.setItem("cart",JSON.stringify(items))
  }, [items]) //this funciton triggers every time there is a change on State: items


  return (
    <CartItemsProvider value={{ items, setItems, addItems, decreaseItems, deleteItems }}>
      {/* See here! This is where the state gets passed to the values of the bones of the context, which is accessed from 
  the provider by any of the components it envelopes. This is also why it re-renders on change! */}
      <BrowserRouter>
        <HtmlNavigation />
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/shop" element={<ShopPage />} />

          {/* Contact Routes */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/form-contact" element={<FormContactPage />} />

          {/* Events Routes */}
          <Route path="/events" element={<EventsPage />} />
          <Route path="/event/:id" element={<EventPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/academy" element={<AcademyPage />} />


          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/purchases" element={<PurchasesPage />} />
          <Route path="/account-events" element={<AccountEventsPage />} />
          <Route path="/signin" element={<SigninPage />} />
          <Route path="/checkout" element={<CustomCheckoutPage />} />

          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/signin" element={<AdminSigninPage />} />
          <Route path="/admin/calendar" element={<CalendarPage />} />
          <Route path="/admin/tables" element={<AdminTablesPage />} />
          <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
          <Route path="/error" element={<ErrorPage />} />
        </Routes>
      </BrowserRouter>
    </CartItemsProvider>
  )
}

export default App
