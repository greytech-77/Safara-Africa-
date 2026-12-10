import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Booking terms", description: "Deposits, payments, cancellations and other booking conditions for trips with Safara Africa Expeditions." };

// Fill in the [__] values (deposit %, balance due days) and remove the note before going live.
export default function Terms() {
  return (
    <LegalPage
      title="Booking terms"
      note="Draft: the deposit, balance and cancellation figures are placeholders until Safara Africa Expeditions confirms them."
      sections={[
        ["Quotes and prices", ["Every trip is quoted in US dollars per person for a stated group size and travel dates. A quote is valid for the period shown on it. Prices include the park and conservation fees in force on the date of the quote.", "Park, concession and government fees are set by Tanzania National Parks (TANAPA), the Ngorongoro Conservation Area Authority (NCAA) and the government, and can change at short notice. If they change after you book, we pass on the difference at cost and show you the official notice."]],
        ["Deposit and balance", ["A deposit of [__]% of the trip price confirms your booking. The balance is due [__] days before your trip starts. If you book within [__] days of departure, the full amount is due at booking.", "We accept bank transfer and card payments. Card payments may carry a processing fee, which we show before you pay."]],
        ["Cancellation by you", ["Please tell us in writing. The charges below apply from the day we receive your message.", "90 days or more before departure: no cancellation charge (deposit refunded minus bank charges). 60–89 days: 30% of the trip price (deposit retained). 30–59 days: 50% of the trip price. Fewer than 30 days: 100% of the trip price."]],
        ["Changes by us", ["Weather, road and park conditions sometimes force a change of route or lodge. We replace like with like, or better, at no extra cost to you, and refund the difference if a replacement costs less."]],
        ["Travel insurance", ["Insurance that covers medical treatment, evacuation and cancellation is required for every traveller. For Kilimanjaro and Mount Meru it must cover trekking to the summit altitude."]],
        ["Passports, visas and health", ["You are responsible for a valid passport, visa and any health certificates your nationality and route require. We remind you of the rules we know about when we confirm your trip."]],
        ["Questions and complaints", [`Tell your guide or our office straight away so we can fix things during your trip. After you return, write to ${site.email} and we will reply within 14 days.`]],
      ]}
    />
  );
}
