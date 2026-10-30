/** Real client testimonials only, shared with permission. The section stays hidden while this list is empty. */
export type Testimonial = {
  quote: string;
  name: string;
  business: string;
  /** Optional link to the client's live site or case study */
  url?: string;
};

export const testimonials: Testimonial[] = [];
