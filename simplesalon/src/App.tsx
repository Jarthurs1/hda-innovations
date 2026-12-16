import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.tsx";
import { routerBasename } from "./routerBasename.ts";
import { ScrollToTop } from "./components/ScrollToTop.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";
import { PrivacyPage } from "./pages/PrivacyPage.tsx";
import { SmsConsentPage } from "./pages/SmsConsentPage.tsx";
import { SmsPage } from "./pages/SmsPage.tsx";
import { SmsPrivacyPage } from "./pages/SmsPrivacyPage.tsx";
import { SmsTermsPage } from "./pages/SmsTermsPage.tsx";
import { TermsPage } from "./pages/TermsPage.tsx";

export function App() {
  return (
    <BrowserRouter basename={routerBasename()}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="sms" element={<SmsPage />} />
          <Route path="sms-consent" element={<SmsConsentPage />} />
          <Route path="sms-privacy" element={<SmsPrivacyPage />} />
          <Route path="sms-terms" element={<SmsTermsPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
