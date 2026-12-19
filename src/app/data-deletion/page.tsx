import type { Metadata } from "next";
import Link from "next/link";
import { BusinessDetails } from "@/components/site/business-details";
import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { company } from "@/content/company";

const description =
  "How to ask AppCraft Technology to delete your data, and how a business can disconnect WhatsApp from our software.";

export const metadata: Metadata = {
  title: "Data Deletion",
  description,
  alternates: { canonical: "https://appcraft.in/data-deletion" },
  openGraph: { title: "Data Deletion | AppCraft Technology", description, url: "https://appcraft.in/data-deletion", type: "website" },
};

const deletionRequestHref = `${company.emailHref}?subject=${encodeURIComponent("Data deletion request")}`;

const sections: LegalSection[] = [
  {
    id: "how-to-ask",
    title: "How to ask for deletion",
    body: (
      <p>
        Email <a href={deletionRequestHref}>{company.email}</a> with the subject &quot;Data deletion request&quot;. Anyone
        can ask: a visitor to this website, a client, a user of our software, or a person who has sent messages to a
        business that uses our software.
      </p>
    ),
  },
  {
    id: "what-to-include",
    title: "What to include",
    body: (
      <>
        <ul>
          <li>your name, and the email address or phone number linked to your data;</li>
          <li>
            which product or service it is about, for example AppCraft CRM, Kuriersoft, a project we built for you, or
            the business whose WhatsApp number you messaged;
          </li>
          <li>whether you want all of your data deleted, or only part of it;</li>
          <li>
            if you are a business: your company name and the WhatsApp Business phone number connected to our software.
          </li>
        </ul>
        <p>
          We may ask you to confirm your identity before we delete anything, so that we never delete someone else&apos;s
          data by mistake.
        </p>
      </>
    ),
  },
  {
    id: "what-happens-next",
    title: "What happens next",
    body: (
      <ul>
        <li>We confirm that we have received your request.</li>
        <li>We delete the data within 30 days and tell you when it is done.</li>
        <li>
          If the law requires us to keep some of it, for example invoices and tax records, we tell you what we kept and
          why.
        </li>
        <li>
          If we hold the data for a client business, for example messages you sent to a business that uses our
          software, we tell that business about your request and help it complete the deletion.
        </li>
      </ul>
    ),
  },
  {
    id: "disconnect-whatsapp",
    title: "Disconnecting WhatsApp",
    body: (
      <p>
        A business that has connected its WhatsApp Business account to our software can disconnect it at any time. You
        can remove our app&apos;s access in your Meta business settings, or email us and we will disconnect it for you.
        Once WhatsApp is disconnected, we stop receiving new messages and media for that number. To delete the messages
        and media we have already received, send a deletion request as described above.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>
          Read our <Link href="/privacy">Privacy Policy</Link> to learn more about how we handle personal data.
        </p>
        <BusinessDetails className="rounded-2xl glass-card p-6 sm:p-8" />
      </>
    ),
  },
];

export default function DataDeletionPage() {
  return (
    <LegalPage
      title="Data Deletion"
      intro="How to ask AppCraft Technology to delete your personal data, and how a business can disconnect WhatsApp from our software."
      sections={sections}
    />
  );
}
