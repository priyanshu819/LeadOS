import LegalLayout from "../components/LegalLayout";

const sections = [
  {
    title: "What Are Cookies?",
    content:
      "Cookies are small text files stored in your browser to support website functionality and remember certain preferences."
  },
  {
    title: "Essential Cookies",
    content:
      "LeadOS may use essential cookies to support authentication, session management and platform security."
  },
  {
    title: "Preference Cookies",
    content:
      "Preference cookies may be used to remember user settings and improve the browsing experience."
  },
  {
    title: "Analytics Cookies",
    content:
      "If analytics cookies are introduced, their purpose and applicable consent options will be disclosed."
  },
  {
    title: "Managing Cookies",
    content:
      "Users can manage or delete cookies through their browser settings. Disabling essential cookies may affect platform functionality."
  }
];

function CookiePolicy() {
  return (
    <LegalLayout
      title="Cookie Policy"
      description="Learn about cookies and browser preferences."
      sections={sections}
    />
  );
}

export default CookiePolicy;