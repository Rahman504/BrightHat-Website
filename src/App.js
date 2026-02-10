import NavBar from "./components/header";
import Footer from "./components/footer";
import './App.css';
import Main from "./components/main";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
    <header>
        <NavBar/>
    </header>
    <main>
        <Routes>
            <Route path="/" element={<Main/>}/>

        </Routes>
    </main>
    <footer>
      <Footer/>
    </footer>
    </>
  )
}

export default App;
