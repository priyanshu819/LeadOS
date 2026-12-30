import LegalLayout from "../components/LegalLayout";

const sections = [
  {
    title: "Overview",
    content:
      "This draft outlines the proposed refund framework for future LeadOS subscriptions."
  },
  {
    title: "Subscription Payments",
    content:
      "Subscription billing terms will be communicated to customers before payment."
  },
  {
    title: "Refund Eligibility",
    content:
      "Refund eligibility will be determined according to the final subscription terms and applicable consumer protection laws."
  },
  {
    title: "Duplicate or Incorrect Payments",
    content:
      "Customers experiencing duplicate charges or incorrect billing should contact LeadOS support for review."
  },
  {
    title: "Subscription Cancellation",
    content:
      "Cancellation procedures and access periods will be specified when paid subscriptions become available."
  },
  {
    title: "Refund Requests",
    content:
      "Customers may contact the official LeadOS support channels regarding billing or refund inquiries."
  }
];

function RefundPolicy() {
  return (
    <LegalLayout
      title="Refund Policy"
      description="Information about subscription refunds and billing."
      sections={sections}
    />
  );
}

export default RefundPolicy;