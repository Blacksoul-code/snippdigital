// PLACEHOLDERS. Replace with real, approved client quotes; set `placeholder: false` to remove the on-page tag.
export type Testimonial = { quote: string; name: string; role: string; company: string; image?: string; placeholder: boolean };

export const testimonials: Testimonial[] = [
  { placeholder: true, name: "Client Name", role: "Founder", company: "Company One",
    quote: "Placeholder feedback. Replace this with a real quote from a client who has agreed to be quoted: the challenge they had, the work you did and the outcome in their own words." },
  { placeholder: true, name: "Client Name", role: "Marketing Director", company: "Company Two",
    quote: "Placeholder feedback. A strong testimonial is specific, so ask clients to mention what changed for their business after working with the team." },
  { placeholder: true, name: "Client Name", role: "CEO", company: "Company Three",
    quote: "Placeholder feedback. Add a profile photo through the image field if the client has approved it, or leave it out and initials will be shown." },
];
