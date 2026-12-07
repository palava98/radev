import { Route, Routes } from 'react-router-dom'
import { ScrollManager } from './components/ScrollManager'
import { Layout } from './components/layout/Layout'
import { AboutPage } from './pages/AboutPage'
import { ApproachPage } from './pages/ApproachPage'
import { ArticleTemplatePage } from './pages/ArticleTemplatePage'
import { ContactPage } from './pages/ContactPage'
import { CookiesPage } from './pages/CookiesPage'
import { CareersPage } from './pages/CareersPage'
import { HomePage } from './pages/HomePage'
import { InsightsPage } from './pages/InsightsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlansPage } from './pages/PlansPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { ServicesPage } from './pages/ServicesPage'
import { TermsPage } from './pages/TermsPage'

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="plans" element={<PlansPage />} />
          <Route path="approach" element={<ApproachPage />} />
          <Route path="insights" element={<InsightsPage />} />
          <Route path="insights/article-template" element={<ArticleTemplatePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="cookies" element={<CookiesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
