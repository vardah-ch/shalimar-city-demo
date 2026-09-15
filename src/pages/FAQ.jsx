import SectionHeading from "../components/common/SectionHeading";
import FAQAccordion from "../components/faq/FAQAccordion";
import { faqs } from "../data/faqs";

export default function FAQ() {
  return (
    <div className="pt-28 md:pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" align="center" />
        <div className="mt-8">
          <FAQAccordion items={faqs} />
        </div>
      </div>
    </div>
  );
}
