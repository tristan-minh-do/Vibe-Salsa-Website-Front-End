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
  PricesPage,
  ProfilePage,
  PurchasesPage,
  RegisterPage,
  ServicesPage,
  SettingsPage,
  SigninPage,
} from './pages/index.ts'



function App() {
  return (
    <BrowserRouter>
      <HtmlNavigation />
      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/prices" element={<PricesPage />} />

        {/* Contact Routes */}
        <Route path="/contact" element={<ContactPage/>} />
        <Route path="/form-contact" element={<FormContactPage/>} />

        {/* Events Routes */}
        <Route path="/events" element={<EventsPage />} />
        <Route path="/event/:id" element={<EventPage/>} />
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
  )
}

export default App
