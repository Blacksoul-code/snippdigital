import { services } from "./services";

// Edit the currency/ranges to suit your market.
export const budgets = ["Under $1,000", "$1,000 – $5,000", "$5,000 – $10,000", "$10,000 – $25,000", "$25,000+", "Not sure yet"];
export const serviceOptions = [...services.map((s) => s.title), "Not sure yet"];
