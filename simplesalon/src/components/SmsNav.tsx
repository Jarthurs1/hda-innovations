import { NavLink } from "react-router-dom";
import { pages } from "../content/pages.ts";

const links = [pages.sms, pages.smsConsent, pages.smsPrivacy, pages.smsTerms, pages.privacy, pages.terms];

export function SmsNav() {
  return (
    <nav aria-label="SMS program">
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map((page) => (
          <li key={page.path}>
            <NavLink
              to={page.path}
              end
              className={({ isActive }) =>
                `text-sm underline-offset-4 ${
                  isActive ? "text-sage underline" : "text-muted hover:text-ink"
                }`
              }
            >
              {page.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
