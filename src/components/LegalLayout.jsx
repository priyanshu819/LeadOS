import PageHeader from "./PageHeader";

function LegalLayout({ title, description, sections }) {
  return (
    <div className="min-h-screen bg-slate-50">

      <PageHeader
        badge="LeadOS Legal"
        title={title}
        description={description}
        breadcrumb={title}
      />

      <main className="max-w-5xl mx-auto px-5 py-10">

        <div className="bg-white rounded-2xl border
                        border-slate-200 shadow-sm
                        p-6 md:p-10">

          <p className="text-sm text-amber-700
                        bg-amber-50 rounded-lg p-3 mb-8">
            Draft policy — subject to revision before
            commercial launch.
          </p>

          {sections.map((section, index) => (
            <section
              key={section.title}
              className="mb-8 last:mb-0"
            >
              <h2 className="text-xl font-bold
                             text-slate-900 mb-3">

                {index + 1}. {section.title}

              </h2>

              <p className="text-slate-600 text-sm
                            md:text-base leading-relaxed">

                {section.content}

              </p>
            </section>
          ))}

        </div>
      </main>
    </div>
  );
}

export default LegalLayout;