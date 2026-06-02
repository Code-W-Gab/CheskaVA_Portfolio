import About from "../Components/About";
import Experiences from "../Components/Experiences";
import Footer from "../Components/Footer";
import Home from "../Components/Home";
import Services from "../Components/Services";
import Tools from "../Components/Tools";

export default function HomePage() {
  return(
    <main>
      <Home/>
      <About/>
      <Services/>
      <Tools/>
      <Experiences/>
      <Footer/>
    </main>
  )
}