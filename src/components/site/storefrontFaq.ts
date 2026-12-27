// One source for visible answers and search metadata. Prices are expressly planned, not live offers.
export const storefrontTitle = "Claralign — Free Focus Budget & Browser-first Desk";
export const storefrontDescription = "Plan your time with the free Focus Budget calculator. Explore Claralign Desk, a browser-first workspace in development. No installation; purchases are not available.";
export const storefrontFaq = [
  { question: "Is Focus Budget really free?", answer: "Yes. You can calculate your plan, copy it or download it without creating an account." },
  { question: "Do I need to install anything?", answer: "Focus Budget runs right here in your web browser. Claralign Desk is being developed as a browser-first workspace, with no installation planned. Desk is not available for use or purchase yet." },
  { question: "What is Claralign Desk?", answer: "Desk is a personal workspace in development for actions, decisions, weekly plans and progress updates. The view above is an illustration, not an accessible workspace." },
  { question: "What is the planned price of Desk?", answer: "The proposed launch price is $29 USD as a single payment, with no automatic renewal. Desk is still in testing and cannot be purchased or pre-ordered." },
  { question: "Can I buy or access Desk now?", answer: "No. Purchases and account access are not available yet. Paid sales will stay disabled until purchase verification, sign-in, access removal and returning-customer access have all been tested and the release is approved." },
  { question: "Will Desk work after I sign in again?", answer: "Returning-customer browser access is planned, but it is not available or verified yet. Access must be checked against a verified purchase, not a payment success page or a browser-stored flag." },
  { question: "What happens if a Desk purchase is refunded?", answer: "Before Desk is released, testing must confirm that refunded or revoked purchases lose access, including existing signed-in sessions. This is a release requirement, not a currently available feature." },
  { question: "How is my information handled?", answer: "Focus Budget does its calculations on your device; your entries are not sent to Claralign. Reloading this page clears the current plan. Avoid sensitive information. Desk storage and privacy details will be confirmed before release." },
  { question: "How can I get help?", answer: "Email info@claralign.com. Questions and suggestions are welcome." },
] as const;

export function storefrontSearchSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: storefrontFaq.map(({ question, answer }) => ({
      "@type": "Question", name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
