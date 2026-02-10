import NavBar from "./components/header";
import Footer from "./components/footer";
import './App.css';
import Home from "./pages/home";
import { Routes, Route } from "react-router-dom";
import About from "./pages/about";
function App() {
  return (
    <>
    <header>
        <NavBar/>
    </header>
    <main>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>

        </Routes>
    </main>
    <footer>
      <Footer/>
    </footer>
    </>
  )
}

export default App;
