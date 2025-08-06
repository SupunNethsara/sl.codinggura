import Home from "../Home/Home.tsx";
import NavaBar from "./NavaBar.tsx";
import { LanguageProvider } from "../../Context/LanguageContext.tsx";
import StatsSection from "../Stats/StatsSection.tsx";
import Corces from "../Cources/Corces.tsx";

function MainSection() {
  return (
    <LanguageProvider>
      <NavaBar />
      <Home />
      <StatsSection />
        <Corces/>
    </LanguageProvider>
  );
}
export default MainSection;
