import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer"
import Header from "./components/Header"
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Blogs from "./pages/Blogs";
import Error404 from "./pages/Error404";
import Bookappointment from "./pages/Bookappointment";
import BlogDetails from "./pages/BlogDetails";

function App() {

	return (	
		<BrowserRouter>
		<Header />
		<>
		  <Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about-us" element={<About />} />
				<Route path="/services" element={<Services />} />
				<Route path="/blogs" element={<Blogs />} />
				<Route path="/contact-us" element={<Contact />} />
				<Route path="/book-appointment" element={<Bookappointment />} />
				<Route path="blog/:id" element={<BlogDetails />} />
				<Route path="*" element={<Error404 />} />
		 </Routes>
		</>
		<Footer />
		</BrowserRouter>
	  );
}

export default App
