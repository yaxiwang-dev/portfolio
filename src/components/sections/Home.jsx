import { RevealOnScroll } from "../RevealOnScroll"
import { Slider } from "../Slider.jsx";

export const Home = () => {
    return (
        <section id="home" className="min-h-[65svh] md:min-h-screen pt-16 md:pt-0 flex items-center justify-center relative">
            <RevealOnScroll>
                <div className="text-center z-10 px-4">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">
                        Hi, I'm Yaxi
                    </h1>
                    <p className="text-gray-400 text-lg mb-2 max-w-2xl mx-auto">
                        Senior Odoo Developer | Python · Odoo (v14–19) · OWL/POS · Integrations
                    </p>
                    <p className="text-gray-500 text-sm mb-8 max-w-2xl mx-auto">
                        Phnom Penh, Cambodia · Open to remote / part-time (20 hrs/week, UTC+7)
                    </p>
                    <div className="flex justify-center space-x-4">
                        <a href="#projects" 
                            className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden 
                                hover:-translate-y-0.5 hover:-shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]"
                        >
                            View Projects
                        </a>
                        <a href="#contact" 
                            className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 
                                hover:-translate-y-0.5 hover:bg-blue-500/10"
                        >
                            Contact Me
                        </a>
                    </div>

                    {/* TODO: invisible `Slider` in landscape view when height is less than 650px */}
                    <Slider />
                </div>
            </RevealOnScroll>
        </section>
    ) 
}