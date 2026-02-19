import {Routes, Route} from "react-router";
import NavBar from './components/NavBar';
import About from "./routes/About";
import Home from "./routes/Home";
import Contact from "./routes/Contact";
import Footer from "./components/Footer";
import ProductionReports from "./routes/ProductionReports";
import LoginPage from "./routes/LoginPage";

import './App.css'


function App() {


  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<LoginPage/>}/>
          <Route path="/Home" element={<Home/>}/>
          <Route path="/ProductionReports" element={<ProductionReports/>}/>
          <Route path="/About" element={<About/>}/>
          <Route path="/Contact" element={<Contact/>}/>
        </Routes>
        <Footer/>
      </div>
      
    </>
  );
}

export default App
