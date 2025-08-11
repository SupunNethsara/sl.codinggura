import Home from "../Home/Home.tsx";
import NavaBar from "./NavaBar.tsx";
import { LanguageProvider } from "../../Context/LanguageContext.tsx";
import StatsSection from "../Stats/StatsSection.tsx";
import Corces from "../Cources/Corces.tsx";
import {BrowserRouter, Routes , Route} from "react-router-dom";
import { Laravel} from "../AboutCorces/Laravel.tsx";
import ReactNative from "../AboutCorces/ReactNative.tsx";
import FullStackDevelopment from "../AboutCorces/FullStackDevelopment.tsx";
import MainStructure from "../AboutUs/MainStructure.tsx";
import FeaturesList from "../Features/FeaturesList.tsx";
import Feedback from "../Feedbacks/Feedback.tsx";
import Footer from "../Footer/Footer.tsx";

function MainSection() {
  return (
      <BrowserRouter>
          <LanguageProvider>
              <NavaBar />
              <Routes>
                  <Route path="/" element={
                      <>
                          <Home />
                          <StatsSection />
                          <Corces />
                          <MainStructure/>
                        <FeaturesList/>
                          <Feedback/>
                        <Footer/>
                      </>
                  } />
                  <Route path="/laravel" element={<Laravel />} />
                  <Route path="/reactnative" element={<ReactNative />} />
                  <Route path="/fullstack" element={<FullStackDevelopment />} />
              </Routes>
          </LanguageProvider>
      </BrowserRouter>

  );
}
export default MainSection;
