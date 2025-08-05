import Home from "../Home/Home.tsx";
import NavaBar from "./NavaBar.tsx";
import { LanguageProvider } from "../../Context/LanuageContext.tsx";

function MainSection() {
  return (
    <LanguageProvider>
      <NavaBar />
      <Home />
    </LanguageProvider>
  )

}
export default MainSection;
