import { RevealOnScroll } from "../RevealOnScroll"

const skillGroups = [
    {
        title: "Languages",
        skills: ["Python", "JavaScript", "XML", "SQL"],
    },
    {
        title: "Odoo Backend",
        skills: [
            "ORM", "Custom models & mixins", "Access rights (ACL, record rules)", "View inheritance",
            "Controllers", "QWeb reports", "Scheduled & automated actions",
        ],
    },
    {
        title: "Odoo Frontend",
        skills: [
            "OWL components", "POS customization", "QWeb templates", "Patching core components, models & services",
        ],
    },
    {
        title: "Integrations & APIs",
        skills: [
            "REST APIs", "XML-RPC / JSON-RPC", "Webhooks", "API keys, tokens & JWT", "Postman / Swagger",
            "Payment, delivery & SMS gateways", "Mobile app backends", "FastAPI",
        ],
    },
    {
        title: "Deployment & Infrastructure",
        skills: [
            "Ubuntu", "Nginx", "PostgreSQL", "Odoo.sh", "DigitalOcean", "Cloudflare (DNS, Tunnels)", "Git",
        ],
    },
]

const integrations = [
    { name: "ABA PayWay", detail: "QR code payments in POS with automatic payment confirmation" },
    { name: "pandasend (Foodpanda)", detail: "delivery requests created from website orders" },
    { name: "CUSCEN", detail: "automated posting of POS sales summaries at session close" },
    { name: "PlasGate", detail: "SMS OTP verification for website sign-up" },
]

export const About = () => {
    return (
        <section 
            id="about" 
            className="min-h-screen flex items-center justify-center py-12 md:py-20 scroll-mt-16 md:scroll-mt-0"
        >
            <RevealOnScroll>
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">About Me</h2>

                    <div className="rounded-xl p-5 md:p-8 border-white/10 border hover:-translate-y-1 transition-all">
                        <p className="text-gray-300 mb-6">
                            Senior Odoo developer with 5 years of experience across Odoo 14–19 (Community and Enterprise), having built and maintained 20+ custom modules for 30+ clients in wholesale, retail, and food &amp; beverage. Strong in backend business logic, OWL and POS customization, external integrations and server deployment. I have migrated modules between major versions and mentored 10+ junior developers, and I deliver clean, maintainable solutions independently.
                        </p>

                        <div className="md:columns-2 md:gap-6">
                            {skillGroups.map((group) => (
                                <div key={group.title} className="rounded-xl p-2 md:p-4 mb-4 break-inside-avoid hover:-translate-y-1 transition-all">
                                    <h3 className="text-xl font-bold mb-4">{group.title}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {group.skills.map((tech) => (
                                            <span 
                                                key={tech}
                                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 mt-8">
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <h4 className="text-xl font-bold mb-4"> Education </h4>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>
                                    <strong>Bachelor's Degree in Telecommunication &amp; Electronics Engineering</strong> - Royal University of Phnom Penh (2023)
                                </li>
                                <li>
                                    LLM Fundamentals: From Basics to AI Agents (certificate of participation)
                                </li>
                                <li>
                                    Short courses: Arduino programming (National Polytechnic Institute of Cambodia), basic robotics mechanics (Royal University of Phnom Penh)
                                </li>
                            </ul>
                            <h4 className="text-xl font-bold mt-6 mb-4"> Languages </h4>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>Khmer - Native</li>
                                <li>English - Professional working proficiency (B2)</li>
                            </ul>
                        </div>
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <h4 className="text-xl font-bold mb-4"> Work Experience </h4>
                            <div className="space-y-4 text-gray-300">
                                <div>
                                    <h4 className="font-semibold"> Senior Odoo Developer </h4>
                                    <h4> at ERP CAMBODIA / E.R.P COMPAZ (2021 - Present)</h4>
                                    <p className="text-sm text-gray-500">Full-time since 2023; started as a volunteer in 2021, then part-time</p>
                                </div>
                                <ul className="list-disc list-inside text-gray-300 space-y-2">
                                    <li>Developed and maintained 20+ custom Odoo modules for sales, purchase, inventory and accounting, serving 30+ clients in wholesale, retail, food &amp; beverage, and IT services.</li>
                                    <li>Customized Odoo POS with OWL for restaurants, cafés and retail shops.</li>
                                    <li>
                                        Integrated Odoo with external services through REST APIs:
                                        <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-gray-400">
                                            {integrations.map((item) => (
                                                <li key={item.name}>
                                                    <strong className="text-gray-300">{item.name}:</strong> {item.detail}
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                    <li>Migrated business modules and internal APIs across Odoo versions, adapting ORM code, XML views and JavaScript components.</li>
                                    <li>Deployed and configured Odoo on Odoo.sh and Ubuntu servers, using Nginx as a reverse proxy with SSL and Cloudflare for DNS and secure tunnels.</li>
                                    <li>Mentored 10+ junior developers through code reviews and internal training sessions.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};
