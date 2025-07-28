import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./page/HomePage";
import About from "./page/About";
import Courses from "./page/Courses";
import Categories from "./page/Categories";
import Instructors from "./page/Instructors";
import Pricing from "./page/Pricing";
import Contactpage from "./page/Contactpage";
import Footer from "./components/Footer";
import Login from "./page/Login";
import Register from "./page/Register";
import CourseRegister from "./page/CourseRegister";
import ViewCourseRegistrations from "./page/ViewCourseRegistrations";
import Dashboard from "./page/Dashboard";


function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/instructors" element={<Instructors />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contactpage />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
                <Route path="/CourseRegister" element={<CourseRegister/>} />
                                <Route path="/view" element={<ViewCourseRegistrations/>} />
                                        <Route path="/dashboard" element={<Dashboard/>} />
                        

                



        
       
      </Routes>
    </>
  );
}

export default App;
