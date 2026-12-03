import { Building2, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "@/i18n/Link";
import { Button } from "@/components/ui/button";
import { partners } from "@/data/partners";

export default function PartnerGrid() {
  const { t } = useTranslation();

  return (
    <ul aria-label={t("partners.alt")} className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {partners.map(({ name, asset }) => (
        <li key={name} className="flex aspect-[3/2] min-w-0 items-center justify-center rounded-lg border border-border bg-[hsl(var(--partner-logo-surface))] p-4 md:p-5">
          <img src={asset.url} alt={name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
        </li>
      ))}
      <li className="min-w-0">
        <Button asChild variant="outline" className="flex aspect-[3/2] h-auto w-full flex-col gap-2 whitespace-normal rounded-lg border-dashed bg-card p-4 text-center text-primary">
          <Link to="/contact/">
            <Building2 aria-hidden="true" focusable="false" size={24} />
            <span className="inline-flex items-center gap-1 text-sm font-semibold">
              {t("partners.yourCompany")}
              <ArrowUpRight aria-hidden="true" focusable="false" size={14} className="shrink-0" />
            </span>
          </Link>
        </Button>
      </li>
    </ul>
  );
}