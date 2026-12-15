import { RevealOnScroll } from "../RevealOnScroll"

const projects = [
    {
        title: "Odoo POS Customization",
        description: "POS solutions tailored to the daily operations of restaurants, cafés and retail shops.",
        points: [
            "Payments: ABA PayWay QR, USD/KHR dual currency.",
            "Orders and pricing: table management, order notes, kitchen display, combos and add-ons, discounts, promotions and loyalty.",
            "Controls and stock: cashier restrictions and out-of-stock blocking.",
            "Screens and printing: custom popups, customer-facing display, Khmer receipts, kitchen and bar printers.",
            "Hardware and integration: receipt printers, barcode scanners, cash drawers, payment terminals and CUSCEN sales reporting.",
        ],
        stack: ["Odoo 15/17/18 POS", "OWL", "Python", "REST APIs"],
    },
    {
        title: "Mobile Sales App APIs",
        description: "Backend APIs for a live mobile app that sales staff use to browse products and create orders.",
        points: [
            "Built 30+ REST endpoints with Odoo controllers for the Flutter app, serving 10+ users.",
            "Covered login, product browsing, stock checks, order creation, invoice viewing, check-in/out and notifications.",
            "Secured access with JWT authentication.",
            "Added pagination, input validation and consistent error responses, and documented the endpoints in Postman.",
        ],
        stack: ["Odoo 18/19", "Python", "REST APIs", "JWT", "Postman", "Flutter"],
    },
    {
        title: "Exchange Rate Proxy Service",
        description: "A small service hosted in Cambodia that lets Odoo reach a local exchange rate website that is blocked to visitors from outside the country.",
        points: [
            "Built a FastAPI service that forwards requests from Odoo to the local website.",
            "Automated fetching and updating of exchange rates in Odoo.",
        ],
        stack: ["Odoo", "FastAPI"],
    },
    {
        title: "Digital Signage and Video Wall (Museum)",
        description: "A museum display system, currently in testing, that plays image slideshows, video loops and web pages, including one video synchronized across a three-panel video wall. It runs on the local network without needing internet.",
        points: [
            "Built the FastAPI and Socket.IO service that pushes content updates from Odoo to the displays.",
            "Designed the synchronization approach that keeps video playback aligned across the three panels.",
            "Contributed to the Odoo backend and the React player that runs in the Tizen web browser.",
            "Scope: 10+ Samsung signage displays, 10+ Android devices and 1 video wall (three-panel sync).",
            "Goal: content updates reach screens from Odoo in seconds, replacing manual USB transfers.",
        ],
        stack: ["Odoo 19", "FastAPI", "Socket.IO", "React", "Samsung Tizen", "Android"],
    },
]

export const Projects = () => {
    return (
        <section 
            id="projects"
            className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">Featured Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.map((project) => (
                            <div 
                                key={project.title}
                                className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                            >
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-400 mb-4">{project.description}</p>
                                <ul className="list-disc list-inside text-gray-300 text-sm space-y-1 mb-4">
                                    {project.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                                <div className="flex flex-wrap gap-2">
                                    {project.stack.map((tech) => (
                                        <span 
                                            key={tech}
                                            className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};
