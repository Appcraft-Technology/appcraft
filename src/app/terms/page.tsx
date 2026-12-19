import type { Metadata } from "next";
import Link from "next/link";
import { BusinessDetails } from "@/components/site/business-details";
import { ExternalLink, LegalPage, type LegalSection } from "@/components/site/legal-page";
import { company } from "@/content/company";

const description =
  "The terms for using AppCraft Technology's website, services and software, including WhatsApp features.";

export const metadata: Metadata = {
  title: "Terms of Service",
  description,
  alternates: { canonical: "https://appcraft.in/terms" },
  openGraph: { title: "Terms of Service | AppCraft Technology", description, url: "https://appcraft.in/terms", type: "website" },
};

const sections: LegalSection[] = [
  {
    id: "about-these-terms",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms are an agreement between you and {company.name} (&quot;AppCraft&quot;, &quot;we&quot;,
          &quot;us&quot;), New Delhi, India. They apply when you use appcraft.in, hire us for services, or use software
          that we build and run, including our software products. By using our website, services or software, you
          accept these terms. If you accept them for a company, you confirm that you are allowed to do so.
        </p>
        <p>
          If you have a signed proposal, contract or order with us, it applies too. Where it differs from these terms,
          the proposal, contract or order takes priority.
        </p>
      </>
    ),
  },
  {
    id: "our-services",
    title: "Our services",
    body: (
      <p>
        We build apps, websites, business software, CRM and AI automation, and we run software products. The scope,
        deliverables and timeline of each project are set out in the proposal or statement of work we agree with you.
        We carry out our work with reasonable skill and care. Changes to the scope are agreed in writing and may change
        the price and timeline.
      </p>
    ),
  },
  {
    id: "using-our-software",
    title: "Using our software",
    body: (
      <>
        <ul>
          <li>Keep your account details correct and your sign-in details safe.</li>
          <li>You are responsible for what happens under your account.</li>
          <li>
            Tell us at once at <a href={company.emailHref}>{company.email}</a> if you think someone else is using your
            account.
          </li>
        </ul>
        <p>You agree not to:</p>
        <ul>
          <li>break any law, or use our software to send spam or messages people have not agreed to receive;</li>
          <li>upload malware, or try to break, overload or get around the security of our software;</li>
          <li>access other customers&apos; data;</li>
          <li>copy, resell or reverse-engineer our software without our written permission.</li>
        </ul>
        <p>We may suspend access that breaks these rules or puts other people at risk.</p>
      </>
    ),
  },
  {
    id: "your-responsibilities",
    title: "Your responsibilities",
    body: (
      <>
        <ul>
          <li>Give us the information, content, access and feedback we need, on time.</li>
          <li>Make sure you have the right to use the content and data you give us or put into our software.</li>
          <li>
            Have a lawful basis, such as consent, for the personal data of your own customers that you store or process
            with our software, and give them any notices the law requires.
          </li>
          <li>Follow the laws that apply to your business, including data protection and consumer protection laws.</li>
        </ul>
        <p>
          You own the data you put into our software. We use it only to provide the service to you, as described in our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "whatsapp-features",
    title: "WhatsApp features",
    body: (
      <>
        <p>If you connect your WhatsApp Business account to our software:</p>
        <ul>
          <li>
            you must follow the{" "}
            <ExternalLink href="https://business.whatsapp.com/policy">WhatsApp Business Messaging Policy</ExternalLink>,
            the{" "}
            <ExternalLink href="https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform">
              Meta Terms for WhatsApp Business Platform
            </ExternalLink>{" "}
            and the other Meta and WhatsApp terms that apply to your account;
          </li>
          <li>message only people who have agreed to hear from you, and respect requests to stop;</li>
          <li>
            you are responsible for the messages you send and for how you use the messages and media you receive;
          </li>
          <li>
            Meta may charge for WhatsApp messages under its own pricing, and may limit or suspend WhatsApp accounts under
            its policies. We do not control Meta&apos;s decisions or the availability of WhatsApp;
          </li>
          <li>
            you can disconnect WhatsApp from our software at any time (see{" "}
            <Link href="/data-deletion">Data Deletion</Link>).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "fees-and-payment",
    title: "Fees and payment",
    body: (
      <p>
        Prices, payment terms and applicable taxes are as set out in the proposal, quotation or invoice we agree with
        you. Please pay invoices by their due date. If an invoice stays unpaid, we may pause work or access to our
        software after telling you.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <ul>
        <li>
          Our software products, tools, code libraries, designs, brand and website content belong to {company.name}.
          While your agreement with us is active, you have a limited, non-exclusive right to use them.
        </li>
        <li>
          Ownership of the custom work we create for you is as set out in your proposal or contract. Unless it says
          otherwise, it passes to you once you have paid for it in full. We keep ownership of our existing tools,
          libraries and know-how, and you may use them as part of what we deliver to you.
        </li>
        <li>
          Your content and data stay yours. You allow us to use them only to provide our services to you.
        </li>
      </ul>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    body: (
      <p>
        We each keep the other&apos;s confidential information private and use it only for our work together, unless
        the law requires us to disclose it.
      </p>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-party services",
    body: (
      <p>
        Our work and software may rely on third-party services, such as hosting providers, app stores, payment gateways
        and Meta&apos;s WhatsApp Business Platform. Their own terms apply to them, and we are not responsible for their
        availability or actions.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          We provide our software &quot;as is&quot; and &quot;as available&quot;, and we cannot promise that it will
          always be available or free of errors. To the extent the law allows:
        </p>
        <ul>
          <li>we are not liable for indirect or consequential losses, such as lost profits, revenue or data;</li>
          <li>
            our total liability for any claim is limited to the amount you paid us for the service concerned in the 12
            months before the claim.
          </li>
        </ul>
        <p>Nothing in these terms limits any liability that cannot be limited under Indian law.</p>
      </>
    ),
  },
  {
    id: "suspension-and-termination",
    title: "Suspension and termination",
    body: (
      <p>
        You can stop using our software at any time, and end a project as set out in your proposal or contract. We may
        suspend or end your access if you break these terms, do not pay, or use our software in a way that creates a
        legal or security risk. When an engagement ends, you pay for the work done and the services used up to that
        date, and we handle your data as described in our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. The courts in New Delhi have exclusive jurisdiction over any
        dispute arising from them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms. When we do, we will change the &quot;Last updated&quot; date at the top of this page
        and tell clients about important changes. If you keep using our website, services or software after an update,
        you accept the new terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>Questions about these terms? Contact us.</p>
        <BusinessDetails className="rounded-2xl glass-card p-6 sm:p-8" />
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The terms for using AppCraft Technology's website, services and software, including features that connect to WhatsApp."
      sections={sections}
      showContents
    />
  );
}
