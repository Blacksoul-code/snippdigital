// DRAFT TEMPLATES, not legal advice. Fill the [bracketed] items, have a qualified professional review, then set reviewed: true.
export const legal = {
  reviewed: false,
  lastUpdated: "17 December 2026",
  businessName: "[Legal business name]",
  jurisdiction: "[Jurisdiction]",
  retention: "[retention period, e.g. 24 months]",
};

export type LegalDoc = { title: string; intro: string; sections: { heading: string; body: string[] }[] };

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  intro: `This policy explains what personal information snippdigital collects through this website and how it is used. The site is operated by ${legal.businessName}.`,
  sections: [
    { heading: "Information we collect", body: [
      "When you use the contact form we collect your name, email address, company (optional), the service you are interested in, your budget range and the project details you write.",
      "Our servers may process technical data such as your IP address for security and abuse prevention, for example to limit repeated form submissions.",
    ] },
    { heading: "How we use it", body: [
      "We use your information to reply to your enquiry, prepare proposals, keep a record of the conversation and protect the website from misuse. We do not sell your personal information.",
    ] },
    { heading: "Service providers", body: [
      "Form submissions are delivered to us by email through Resend, which processes them on our behalf. The site is hosted by [hosting provider]. These providers may process data outside your country.",
    ] },
    { heading: "Cookies and analytics", body: [
      "This website does not currently set advertising or analytics cookies. If we add analytics or similar tools, we will update this policy and, where required, ask for your consent.",
    ] },
    { heading: "How long we keep it", body: [
      `We keep enquiry details for as long as needed to respond and for a reasonable period afterwards, normally ${legal.retention}.`,
    ] },
    { heading: "Your rights", body: [
      "Depending on where you live, you may have the right to access, correct or delete your personal information, or to object to how we use it. To make a request, contact us using the details below.",
    ] },
    { heading: "Security", body: [
      "We use HTTPS, input validation and rate limiting to protect the site. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
    ] },
    { heading: "Children", body: ["This website is not intended for children, and we do not knowingly collect their personal information."] },
    { heading: "Changes", body: ["We may update this policy from time to time. The date at the top shows when it was last changed."] },
  ],
};

export const terms: LegalDoc = {
  title: "Terms & Conditions",
  intro: `These terms govern your use of the snippdigital website, operated by ${legal.businessName}. By using the site you agree to them.`,
  sections: [
    { heading: "Use of the website", body: ["You may use this website for lawful purposes only. Do not attempt to disrupt it, gain unauthorised access, or submit false or harmful content through the contact form."] },
    { heading: "Intellectual property", body: ["The website’s design, text, graphics and code are owned by us or our licensors and may not be copied or reused without permission. Sample projects shown on the site are illustrative."] },
    { heading: "Enquiries and services", body: ["Sending an enquiry does not create a contract. Any services are provided under a separate written agreement that sets out scope, fees and timelines."] },
    { heading: "Third-party links", body: ["The site may link to other websites. We do not control them and are not responsible for their content or practices."] },
    { heading: "Disclaimer", body: ["The website is provided “as is”. We aim to keep information accurate and up to date but do not warrant that it is complete, error-free or always available."] },
    { heading: "Limitation of liability", body: ["To the extent permitted by law, we are not liable for any indirect or consequential loss arising from your use of the website."] },
    { heading: "Governing law", body: [`These terms are governed by the laws of ${legal.jurisdiction}.`] },
    { heading: "Changes", body: ["We may update these terms from time to time. Continued use of the website means you accept the updated terms."] },
  ],
};
