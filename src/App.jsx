
import './App.css'
import Homepage from './components/Homepage';
import { Routes, Route } from "react-router-dom";
import Contact from './components/Contact';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './components/About';
import Services from './components/Services';


function App() {
  
  return (
    <>
  <Header text = "Bienvenue sur ma page"/>
      <Routes>
        <Route path={"/"} element={<Homepage/>}/>
        <Route path={"/Contact"} element={<Contact/>}/>
         <Route path={"/About"} element={<About/>}/>
         <Route path={"/Services"} element={<Services/>}/>

        
      </Routes>
        <Footer/>
    </>
  )
}

export default App
