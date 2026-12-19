import type { Metadata } from "next";
import Link from "next/link";
import { BusinessDetails } from "@/components/site/business-details";
import { ExternalLink, LegalPage, type LegalSection } from "@/components/site/legal-page";
import { company } from "@/content/company";

const description =
  "How AppCraft Technology collects, uses, shares and protects personal data, including data received through the WhatsApp Business Platform.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "https://appcraft.in/privacy" },
  openGraph: { title: "Privacy Policy | AppCraft Technology", description, url: "https://appcraft.in/privacy", type: "website" },
};

const mail = <a href={company.emailHref}>{company.email}</a>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          {company.name} (&quot;AppCraft&quot;, &quot;we&quot;, &quot;us&quot;) is a product engineering company
          based in New Delhi, India, working since 2013. We build apps, websites, business software, CRM and AI
          automation for our clients, and we run our own software products, such as AppCraft CRM and Kuriersoft.
        </p>
        <BusinessDetails className="rounded-2xl glass-card p-6 sm:p-8" />
      </>
    ),
  },
  {
    id: "scope",
    title: "What this policy covers",
    body: (
      <>
        <p>
          This policy explains how we handle personal data when you visit appcraft.in, contact us, work with us as a
          client, or use software that we build and run, including features connected to the WhatsApp Business
          Platform.
        </p>
        <p>
          When we build or run software for a client business, that business decides how its own customers&apos; data
          is used, and its privacy policy applies to them as well. If one of our products has its own privacy notice,
          that notice applies alongside this policy.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <ul>
        <li>
          <strong>When you contact us.</strong> If you email or phone us, book a call, or fill in a form on this
          website, we receive what you share, such as your name, email address, phone number, company and project
          details.
        </li>
        <li>
          <strong>When you work with us.</strong> Business contact and billing details, and the documents, content and
          access you give us for a project.
        </li>
        <li>
          <strong>When you use our software.</strong> Account details such as your name, email address, phone number,
          company and role, the sign-in details you set, and a record of activity in your account.
        </li>
        <li>
          <strong>Data our clients put into our software.</strong> The records a client business stores or receives in
          our software, for example customers, orders, shipments, messages and files. This can include personal data
          about the client&apos;s own customers. We handle it on the client&apos;s behalf.
        </li>
        <li>
          <strong>Technical data.</strong> IP address, browser and device type, pages visited and server logs.
        </li>
      </ul>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    body: (
      <>
        <ul>
          <li>To reply to you, prepare proposals and deliver the projects we agree with you.</li>
          <li>To provide, maintain, support and secure our software.</li>
          <li>To send service messages, such as account, security and billing messages.</li>
          <li>To understand how our website is used and to improve it.</li>
          <li>To meet our legal, tax and accounting obligations, and to protect our rights.</li>
        </ul>
        <p>
          We do not sell personal data, and we do not use the data our clients put into our software for advertising.
        </p>
      </>
    ),
  },
  {
    id: "whatsapp",
    title: "WhatsApp Business Platform",
    body: (
      <>
        <p>
          Some of our software lets a business connect its WhatsApp Business account to us through Meta&apos;s WhatsApp
          Business Platform, for example using Meta&apos;s Embedded Signup. The business chooses to connect, and it can
          disconnect at any time.
        </p>
        <h3>What we receive</h3>
        <p>
          When a business connects, Meta&apos;s WhatsApp Cloud API sends us the messages and media that people send to
          that business&apos;s WhatsApp number, together with related information:
        </p>
        <ul>
          <li>
            message content, such as text, images, documents and other files (for example, parcel photos sent to a
            courier business that uses Kuriersoft);
          </li>
          <li>the sender&apos;s WhatsApp phone number and profile name;</li>
          <li>timestamps, message IDs and delivery status;</li>
          <li>
            the business&apos;s WhatsApp account and phone number IDs, and the access permissions needed to run the
            connection.
          </li>
        </ul>
        <p>If the business uses our software to send messages, we also process the messages it sends.</p>
        <h3>How we use it</h3>
        <p>
          We use this data only to provide our service to that business, and only on its instructions. For example, we
          show messages in the business&apos;s dashboard, read the details in a parcel photo to fill in a booking, or send
          the replies the business chooses to send. For this data, the business decides how it is used and we act as its
          data processor.
        </p>
        <p>
          We do not sell this data, we do not use it for advertising or marketing, and we do not share it with other
          businesses. We share it only with service providers that help us run the service, such as cloud hosting and
          AI services that read the text in an image, and only as far as they need it to do that work.
        </p>
        <h3>Meta&apos;s terms also apply</h3>
        <p>
          Messages travel through Meta&apos;s WhatsApp Business Platform, so Meta also processes them under its own
          terms and policies, including the{" "}
          <ExternalLink href="https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform">
            Meta Terms for WhatsApp Business Platform
          </ExternalLink>
          , the{" "}
          <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp Privacy Policy</ExternalLink>{" "}
          and the <ExternalLink href="https://www.facebook.com/privacy/policy/">Meta Privacy Policy</ExternalLink>.
        </p>
        <h3>How long we keep it</h3>
        <p>
          We keep WhatsApp messages and media only for as long as the business needs them for the service. The business
          can ask us to delete them at any time (see <Link href="/data-deletion">Data Deletion</Link>). When a business
          disconnects WhatsApp from our software, we stop receiving new messages for that number.
        </p>
        <h3>How we protect it</h3>
        <p>
          We use encrypted connections (HTTPS), limit access to the people who need it to run and support the service,
          and keep access tokens and other credentials private.
        </p>
        <h3>If you sent a message to a business</h3>
        <p>
          If you messaged a business that uses our software, that business is responsible for your data. Please contact
          the business first. You can also write to {mail} and we will help the business handle your request.
        </p>
      </>
    ),
  },
  {
    id: "cookies-and-analytics",
    title: "Cookies and analytics",
    body: (
      <>
        <p>
          This website uses Google Analytics (by Google) and Microsoft Clarity (by Microsoft) to understand how visitors
          use it. These tools set cookies or similar technologies and collect information such as the pages you visit,
          your clicks and scrolling, how long you stay, your device and browser, and your approximate location based on
          your IP address. Microsoft Clarity also records how you move through a page, to produce heatmaps and session
          replays. We use this information only to understand and improve the website.
        </p>
        <p>
          You can block or delete cookies in your browser settings, and you can opt out of Google Analytics with
          Google&apos;s{" "}
          <ExternalLink href="https://tools.google.com/dlpage/gaoptout">opt-out browser add-on</ExternalLink>. Google
          and Microsoft handle this data under the{" "}
          <ExternalLink href="https://policies.google.com/privacy">Google Privacy Policy</ExternalLink> and the{" "}
          <ExternalLink href="https://www.microsoft.com/privacy/privacystatement">
            Microsoft Privacy Statement
          </ExternalLink>
          .
        </p>
        <p>
          The website also loads fonts from Google Fonts and a booking calendar from Cal.com. These services receive
          your IP address when they load, and Cal.com handles any booking details you enter under its own privacy
          policy. Our software uses cookies or similar storage that are needed to keep you signed in and to keep it
          secure.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "When we share information",
    body: (
      <>
        <ul>
          <li>
            <strong>Service providers</strong> that help us run our website and software, such as hosting (this website
            is hosted on Vercel), cloud storage and databases, email, scheduling (Cal.com), analytics (Google and
            Microsoft) and AI services. We share only what each provider needs to do its job.
          </li>
          <li>
            <strong>Meta</strong>, when a business uses the WhatsApp features of our software (see{" "}
            <a href="#whatsapp">WhatsApp Business Platform</a>).
          </li>
          <li>
            <strong>The client business</strong>, for data we process on its behalf.
          </li>
          <li>
            <strong>Authorities or others</strong> when the law requires it, or when it is needed to protect our
            rights, our users or the public.
          </li>
          <li>
            <strong>Anyone else</strong> only with your consent.
          </li>
        </ul>
        <p>
          We do not sell personal data. Some of our providers store or process data outside India. When this happens,
          we take reasonable steps to keep the data protected and we follow the limits set by Indian law.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: (
      <p>
        We keep personal data only for as long as we need it for the purpose we collected it for: account data while
        the account is active, and client data for as long as our agreement with the client requires. We keep some
        records for longer when the law requires it, for example invoices and tax records. When we no longer need
        data, we delete it or make it anonymous.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We use reasonable security safeguards, including encrypted connections, access controls and secure storage of
        credentials, to protect personal data against loss, misuse and unauthorised access. No system is completely
        secure. If a personal data breach happens, we will inform the people affected and the authorities as the law
        requires.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 (and
          the rules made under them), you can:
        </p>
        <ul>
          <li>ask for a summary of the personal data we hold about you and how we use it;</li>
          <li>ask us to correct, complete or update it;</li>
          <li>
            ask us to delete it (see <Link href="/data-deletion">Data Deletion</Link>);
          </li>
          <li>withdraw any consent you have given, at any time;</li>
          <li>nominate another person to use these rights for you if you die or become unable to;</li>
          <li>raise a grievance with us.</li>
        </ul>
        <p>
          To use these rights, write to {mail}. We may need to confirm your identity first. If we process your data on
          behalf of a client business, we will pass your request to that business or help it respond. If you are not
          satisfied with our response, you can complain to the Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: "grievance-officer",
    title: "Grievance Officer",
    body: (
      <>
        <p>
          If you have a complaint or concern about how we handle personal data, contact our Grievance Officer. We will
          acknowledge your complaint and aim to resolve it within one month of receiving it.
        </p>
        <BusinessDetails
          title={`Grievance Officer, ${company.name}`}
          className="rounded-2xl glass-card p-6 sm:p-8"
        />
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our website and services are meant for businesses and adults. They are not directed at children under 18, and
        we do not knowingly collect children&apos;s personal data. If you think a child has given us personal data,
        contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. When we do, we will change the &quot;Last updated&quot; date at
        the top of this page, and we will tell clients and account holders directly about important changes.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>
          Questions about this policy or your personal data? Contact us. You can also read our{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>
        <BusinessDetails className="rounded-2xl glass-card p-6 sm:p-8" />
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How AppCraft Technology collects, uses, shares and protects personal data, including messages and media we receive through the WhatsApp Business Platform."
      sections={sections}
      showContents
    />
  );
}
