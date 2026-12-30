import {
    HiUserGroup, HiDatabase, HiLightningBolt, HiChatAlt2, HiMail, HiChartBar
} from "react-icons/hi";
const features = [
    {
        icon: HiUserGroup,
        title: "AI Lead Generation",
        description: "Attract and capture potential customers."
    },
    {
        icon: HiDatabase,
        title: "Smart CRM",
        description: "Manage all your customers in one place."
    },
    {
        icon: HiLightningBolt,
        title: "AI Lead Scoring",
        description: "Identify high-potential customers using AI."
    },
    {
        icon: HiChatAlt2,
        title: "AI Chatbot",
        description: "Answer customer questions automatically."
    },
    {
        icon: HiMail,
        title: "Automated Follow-ups",
        description: "Automate WhatsApp and email follow-ups."
    },
    {
        icon: HiChartBar,
        title: "Sales Analytics",
        description: "Track sales, conversions and commissions."
    }
];
function Features() {

    return (
        <section id="features"
            className="py-16 md:py-24 px-4 bg-white">

            <div className="max-w-7xl mx-auto">

                <h2 className="text-3xl md:text-5xl font-bold text-center text-slate-900">
                    Everything You Need to Grow
                </h2>

                <p className="text-center text-slate-600 mt-4">
                    Powerful tools to automate your affiliate business.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="p-6 border border-slate-200 rounded-2xl hover:shadow-lg hover:border-indigo-300 transition-all duration-300">
                            <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center">
                                <feature.icon className="text-3xl text-indigo-600" />
                            </div>

                            <h3 className="text-xl font-semibold text-slate-900 mt-5">
                                {feature.title}
                            </h3>

                            <p className="text-slate-600 mt-3 leading-relaxed">
                                {feature.description}
                            </p>
                  </div>
                        
            ))}

                </div>

            </div>

        </section>
    );

}
export default Features;