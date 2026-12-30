import PageHeader from "../components/PageHeader";
import {
  HiUserAdd,
  HiLink,
  HiUserGroup,
  HiChip,
  HiLightningBolt,
  HiChartBar
} from "react-icons/hi";

const guides = [
  {
    title: "Getting Started",
    description:
      "Learn how to create an account and set up your workspace.",
    icon: HiUserAdd
  },
  {
    title: "Connect Social Media",
    description:
      "Connect supported social media accounts and authorized marketing channels.",
    icon: HiLink
  },
  {
    title: "Lead Management",
    description:
      "Capture, organize and manage potential customers in one workspace.",
    icon: HiUserGroup
  },
  {
    title: "AI Lead Qualification",
    description:
      "Understand customer interest and prioritize promising leads using AI.",
    icon: HiChip
  },
  {
    title: "Automated Follow-ups",
    description:
      "Configure automated communication workflows for consenting leads.",
    icon: HiLightningBolt
  },
  {
    title: "Analytics & Reports",
    description:
      "Monitor campaign performance, lead activity and verified conversions.",
    icon: HiChartBar
  }
];

function Documentation() {
  return (
    <div className="min-h-screen bg-slate-50">

      <PageHeader
        badge="LeadOS User Guide"
        title="Product"
        highlight="Documentation"
        description="Explore the planned features and workflows of LeadOS."
        breadcrumb="Documentation"
      />

      <section className="max-w-6xl mx-auto px-5 py-12">

        <div className="bg-indigo-50 border
                        border-indigo-100 rounded-xl
                        p-4 mb-8 text-sm text-indigo-700">

          LeadOS is currently under development.
          Detailed user guides will be published
          as features become available.

        </div>

        <div className="grid grid-cols-1
                        md:grid-cols-2 lg:grid-cols-3
                        gap-6">

          {guides.map((guide) => {
            const Icon = guide.icon;

            return (
              <article
                key={guide.title}
                className="bg-white border
                           border-slate-200 rounded-2xl
                           p-6 shadow-sm
                           hover:shadow-md
                           transition-shadow"
              >

                <div className="w-12 h-12 rounded-xl
                                bg-indigo-100
                                text-indigo-600
                                flex items-center
                                justify-center mb-5">

                  <Icon size={25} />

                </div>

                <h2 className="text-lg font-bold
                               text-slate-900">

                  {guide.title}

                </h2>

                <p className="mt-3 text-sm
                              text-slate-600
                              leading-relaxed">

                  {guide.description}

                </p>

                <span className="inline-block mt-5
                                 text-xs font-medium
                                 text-indigo-600
                                 bg-indigo-50
                                 rounded-full px-3 py-1">

                  Coming Soon

                </span>

              </article>
            );
          })}

        </div>
      </section>
    </div>
  );
}

export default Documentation;