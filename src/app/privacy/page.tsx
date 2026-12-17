import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" }, description: "How Safara Africa Expeditions collects, uses and protects the personal data you share with us." };

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      note="Draft: have a lawyer review this page, then set publish.legalApproved in content/site.ts. Visitors do not see this note."
      sections={[
        ["Who we are", [`${site.name} is a tour operator based in Arusha, Tanzania. We are responsible for the personal data you share with us through this website, by email, by phone or on WhatsApp. Contact us about your data at ${site.email}.`]],
        ["What we collect", ["Details you give us in the enquiry form: name, email, phone or WhatsApp number, country of residence, travel dates, number of travellers, the trip you are interested in and your message.", "When you book: passport details, dates of birth, dietary and medical needs you choose to share, insurance and flight details. We only collect what we need to run your trip.", "Basic technical data when analytics are switched on: pages visited, device type and approximate location."]],
        ["Why we use it", ["To answer your enquiry and prepare a proposal, at your request, before any contract. To book and run your trip with lodges, parks, airlines and guides. To meet legal duties, such as permits and park registration. To improve the website using aggregated statistics. You can opt out."]],
        ["Who we share it with", ["Only the suppliers needed for your trip (lodges and camps, the park authorities of the countries you visit, airlines, transfer and activity providers) and the services that run this website: hosting, email and enquiry delivery, spam protection and, if enabled, analytics. We never sell your data."]],
        ["How long we keep it", ["Enquiries that do not lead to a booking are deleted after 24 months. Booking records are kept for as long as tax and accounting law requires. You can ask us to delete your data earlier where the law allows."]],
        ["Your rights", [`You can ask to see, correct, export or delete your data, or object to how we use it, by writing to ${site.email}. If you live in the EU or UK you can also complain to your data protection authority.`]],
        ["Changes", ["We will post any change to this policy on this page."]],
      ]}
    />
  );
}
