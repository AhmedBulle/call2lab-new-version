import "@/i18n"; // ✅ Make sure this line is added at the very top
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import About from "./pages/About";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Results from "./pages/Results";
import Cart from "./pages/Cart";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import PrivacyPolicy from "./pages/privacy";
import TermsOfService from "./pages/TermsOfService";
import Accessibility from "./pages/Accessibility";
import OurMission from "./pages/about/OurMission";
import LeadershipTeam from "./pages/about/LeadershipTeam";
import Careers from "./pages/about/Careers";
import NewsUpdate from "./pages/about/NewsUpdate";
import ResearchInnovation from "./pages/about/ResearchInnovation";
import QualityCertifications from "./pages/about/QualityCert";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop"; // ✅ import

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop /> {/* ✅ placed here so it listens to route changes */}
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/results" element={<Results />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about/mission" element={<OurMission />} />
            <Route path="/about/team" element={<LeadershipTeam />} />
            <Route path="/about/careers" element={<Careers />} />
            <Route path="/about/news" element={<NewsUpdate />} />
            <Route path="/about/research" element={<ResearchInnovation />} />
            <Route path="/about/certifications" element={<QualityCertifications />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/accessibility" element={<Accessibility />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
