import SectionHeading from "../components/common/SectionHeading";

export function PrivacyPolicy() {
  return (
    <div className="pt-28 md:pt-32 pb-20 max-w-3xl mx-auto px-4 md:px-6">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" />
      <p className="text-ink-700/80 mt-6 leading-relaxed">
        [DEMO] Replace this page with an approved privacy policy before launch. It should explain
        what information is collected through enquiry forms, how it is used, and how visitors can
        contact Shalimar City about their data.
      </p>
    </div>
  );
}

export function Terms() {
  return (
    <div className="pt-28 md:pt-32 pb-20 max-w-3xl mx-auto px-4 md:px-6">
      <SectionHeading eyebrow="Legal" title="Terms" />
      <p className="text-ink-700/80 mt-6 leading-relaxed">
        [DEMO] Replace this page with approved terms of use before launch.
      </p>
    </div>
  );
}
