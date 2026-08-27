import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PuppySection from "./components/Puppysection";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/contact";
import Footer from "./components/Footer";

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <PuppySection />
                <About />
                <Services />
                <Testimonials />
                <Contact />
            </main>

            <Footer />
        </>
    );
}

export default App;