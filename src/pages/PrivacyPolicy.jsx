import LegalLayout from "../components/LegalLayout";

const sections = [
  {
    title: "Introduction",
    content:
      "LeadOS aims to respect your privacy and protect your personal information."
  },
  {
    title: "Information Collection",
    content:
      "When operational, LeadOS may collect account information, contact details, authorized lead data and platform usage information necessary to provide its services."
  },
  {
    title: "Use of Information",
    content:
      "Information may be used for account management, lead management, automation, analytics and customer support."
  },
  {
    title: "Data Security",
    content:
      "LeadOS aims to implement appropriate security measures to protect user information against unauthorized access."
  },
  {
    title: "Third-Party Integrations",
    content:
      "Connected social media platforms and external services may process information according to their respective privacy policies."
  },
  {
    title: "User Rights",
    content:
      "Users may have rights to access, correct or request deletion of their personal information under applicable laws."
  },
  {
    title: "Contact",
    content:
      "Privacy-related inquiries can be directed to the official LeadOS contact channels."
  }
];

function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="Understand how LeadOS intends to handle your information."
      sections={sections}
    />
  );
}

export default PrivacyPolicy;