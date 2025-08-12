import Home from "../Home/Home.tsx";

import { LanguageProvider } from "../../Context/LanguageContext.tsx";
import StatsSection from "../Stats/StatsSection.tsx";
import Corces from "../Cources/Corces.tsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Laravel } from "../AboutCorces/Laravel.tsx";
import ReactNative from "../AboutCorces/ReactNative.tsx";
import FullStackDevelopment from "../AboutCorces/FullStackDevelopment.tsx";
import MainStructure from "../AboutUs/MainStructure.tsx";
import FeaturesList from "../Features/FeaturesList.tsx";
import Feedback from "../Feedbacks/Feedback.tsx";
import Footer from "../Footer/Footer.tsx";
import NavaBar from "./NavaBar.tsx";
import ScrollToTop from "../../Context/ScrollToTop.tsx";

function MainSection() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <NavaBar />
        <ScrollToTop/>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <section id="home">
                  <Home />
                </section>
                <section id="stats">
                  <StatsSection />
                </section>
                <section id="courses">
                  <Corces />
                </section>
                <section id="about">
                  <MainStructure />
                </section>
                <section id="features">
                  <FeaturesList />
                </section>
                <section id="feedback">
                  <Feedback />
                </section>
                <section id="contact">
                  <Footer />
                </section>
              </>
            }
          />
          <Route path="/laravel" element={<Laravel />} />
          <Route path="/reactnative" element={<ReactNative />} />
          <Route path="/fullstack" element={<FullStackDevelopment />} />
          <Route path="/lms" element={<div>LMS Page Content</div>} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default MainSection;