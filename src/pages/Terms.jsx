import LegalLayout from "../components/LegalLayout";

const sections = [
  {
    title: "Acceptance of Terms",
    content:
      "Use of LeadOS services will be subject to the final published terms and applicable laws."
  },
  {
    title: "User Accounts",
    content:
      "Users are responsible for maintaining the confidentiality of their account credentials and activities."
  },
  {
    title: "Acceptable Use",
    content:
      "Users must not use LeadOS for unlawful activities, spam, unauthorized data collection or fraudulent marketing."
  },
  {
    title: "AI and Automation",
    content:
      "AI-generated recommendations may contain inaccuracies. Users are responsible for reviewing automated communications and business decisions."
  },
  {
    title: "Subscriptions",
    content:
      "Paid subscription features, pricing and billing conditions will be specified before commercial availability."
  },
  {
    title: "Intellectual Property",
    content:
      "LeadOS branding, original software and platform designs are protected under applicable intellectual property laws."
  },
  {
    title: "Service Availability",
    content:
      "Platform features may change during development and may be temporarily unavailable during maintenance."
  }
];

function Terms() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      description="Guidelines for using the LeadOS platform."
      sections={sections}
    />
  );
}

export default Terms;