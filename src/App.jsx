import { Routes, Route, useLocation } from "react-router-dom";
import NavigationBar from "./Components/NavigationBar/NavigationBar";
import HomePage from "./Components/Home/HomePage";
import AboutUs from "./Components/OtherRoutes/AboutUs/AboutUs";
import ContactCommon from "./Components/ContactCommon/ContactCommon";
import Footer from "./Components/OtherRoutes/Footer/Footer";
import ContactUs from "./Components/OtherRoutes/ContactUs/ContactUs";
import ProjectsPage from "./Components/OtherRoutes/Projects/ProjectsPage";
import ProjectDetail from "./Components/OtherRoutes/Projects/ProjectDetail";
import OngoingProjectsPage from "./Components/OtherRoutes/Projects/OngoingProjectsPage";
import CompletedProjectsPage from "./Components/OtherRoutes/Projects/CompletedProjectsPage";
import ChannelPartnerPage from "./Components/OtherRoutes/ChannelPartner/ChannelPartnerPage";
import ViewsMediaPage from "./Components/OtherRoutes/ViewAndMedia/ViewsMediaPage";
import NewsPage from "./Components/OtherRoutes/News/News";
import NewsDetail from "./Components/OtherRoutes/News/NewsDetail";
import Signet from "./Components/OtherRoutes/Signet/Signet";
import Loader from "./Components/Loader/Loader";
import { ScrollProgressBar } from "./Components/Common/ScrollReveal/ScrollReveal";

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white text-navy-950 flex flex-col selection:bg-gold-400 selection:text-navy-950 font-outfit">
      <ScrollProgressBar />
      <Loader />
      <NavigationBar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/ongoing" element={<OngoingProjectsPage />} />
          <Route path="/completed" element={<CompletedProjectsPage />} />
          <Route path="/partner" element={<ChannelPartnerPage />} />
          <Route path="/gallery" element={<ViewsMediaPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsDetail />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/signet" element={<Signet />} />
        </Routes>
      </main>
      {location.pathname !== "/contact" && <ContactCommon />}
      <Footer />
    </div>
  );
}

export default App;
