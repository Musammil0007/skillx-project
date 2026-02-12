  import { BrowserRouter, Routes,Route } from "react-router-dom";
  import Nav from "./components/navBar/Nav";
  import Home from "./pages/home/Home";
  import About from "./pages/about/About"
  import Road from "./pages/roadMap/Road"
  import Courses from "./pages/courses/Courses"
  import Footer from "./components/footer/Footer";
  import Login from "./pages/Login/Login";
  function App() {
    return (
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/"element={<Home/>}/>
          <Route path="/about"element={<About/>}/>
          <Route path="/roadmap" element={<Road/>}/>
          <Route path="/study" element={<Courses/>}/>
          <Route path="/login" element={<Login/>}/>
        </Routes>
        <Footer/>

      </BrowserRouter>
    );
  }

  export default App;

