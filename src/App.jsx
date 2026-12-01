// App: the shared layout. Header and Footer appear once here and stay on screen,
// while <Routes> swaps in the page that matches the current URL.
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Introduction from "./pages/Introduction.jsx";
import Contract from "./pages/Contract.jsx";
import About from "./pages/About.jsx";

export default function App() {
    const location = useLocation();

    // A normal page load starts at the top; React page changes don't, so scroll up ourselves.
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/introduction" element={<Introduction />} />
                <Route path="/contract" element={<Contract />} />
                <Route path="/about" element={<About />} />
                {/* Any unknown address falls back to the home page. */}
                <Route path="*" element={<Home />} />
            </Routes>
            <Footer />
        </>
    );
}
