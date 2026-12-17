import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Booking terms", alternates: { canonical: "/terms" }, description: "Deposits, payments, cancellations and other booking conditions for trips with Safara Africa Expeditions." };

// The deposit, balance and cancellation figures are stated in each written quote. Once you have fixed company-wide figures
// (and a lawyer has read this page), write them here and set publish.legalApproved in content/site.ts.
export default function Terms() {
  return (
    <LegalPage
      title="Booking terms"
      note="Draft: have a lawyer review this page, then set publish.legalApproved in content/site.ts. Visitors do not see this note."
      sections={[
        ["Quotes and prices", ["Every trip is quoted in US dollars per person for a stated group size and travel dates. A quote is valid for the period shown on it. Prices include the park and conservation fees in force on the date of the quote.", "Park, permit, concession and government fees are set by the park authorities and governments of the countries you visit, and can change at short notice. If they change after you book, we pass on the difference at cost and show you the official notice."]],
        ["Deposit and balance", ["A deposit confirms your booking and the balance is due before your trip starts. Your written quote states both amounts and both dates, so you know them before you pay anything.", "Your quote also lists the ways you can pay. If a payment method carries a fee, we show it before you pay."]],
        ["Cancellation by you", ["Please tell us in writing. Charges depend on how close to departure you cancel, because camps, parks and airlines charge us in the same way.", "The cancellation dates and percentages for your trip are set out in your written quote. Please read them before you pay the deposit, and ask us about anything that is unclear."]],
        ["Changes by us", ["Weather, road and park conditions sometimes force a change of route or lodge. We replace like with like, or better, at no extra cost to you, and refund the difference if a replacement costs less."]],
        ["Travel insurance", ["Insurance that covers medical treatment, evacuation and cancellation is required for every traveller. For Kilimanjaro and Mount Meru it must cover trekking to the summit altitude."]],
        ["Passports, visas and health", ["You are responsible for a valid passport, visa and any health certificates your nationality and route require. We remind you of the rules we know about when we confirm your trip."]],
        ["Questions and complaints", [`Tell your guide or our office straight away so we can fix things during your trip. After you return, write to ${site.email} and we will reply within 14 days.`]],
      ]}
    />
  );
}
