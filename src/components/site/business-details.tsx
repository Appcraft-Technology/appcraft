import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/content/company";

const linkClass =
  "rounded-sm outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-accent-blue-bright focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Business name, address, phone and email as one contact block. */
export function BusinessDetails({
  title = company.name,
  addressNote,
  className = "",
}: {
  title?: string;
  addressNote?: string;
  className?: string;
}) {
  return (
    <address className={`not-italic ${className}`}>
      <p className="font-medium text-ink">{title}</p>
      <ul className="mt-4 space-y-3 text-sm text-ink-muted">
        <li className="flex items-start gap-3">
          <MapPin className="mt-0.5 size-4 shrink-0 text-accent-blue" aria-hidden />
          <span>
            <span className="block text-balance">{company.address}</span>
            {addressNote ? <span className="mt-1 block">{addressNote}</span> : null}
          </span>
        </li>
        <li className="flex items-start gap-3">
          <Phone className="mt-0.5 size-4 shrink-0 text-accent-blue" aria-hidden />
          <a href={company.phoneHref} className={linkClass}>
            {company.phone}
          </a>
        </li>
        <li className="flex items-start gap-3">
          <Mail className="mt-0.5 size-4 shrink-0 text-accent-blue" aria-hidden />
          <a href={company.emailHref} className={linkClass}>
            {company.email}
          </a>
        </li>
      </ul>
    </address>
  );
}
