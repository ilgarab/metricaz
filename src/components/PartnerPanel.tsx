import { useTranslation } from "react-i18next";
import partnerPanelSrc from "@/assets/partner-logo-panel.webp";

export default function PartnerPanel() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-5xl pb-1">
      <img
        src={partnerPanelSrc}
        alt={t("partners.alt")}
        loading="lazy"
        decoding="async"
        width={1920}
        height={702}
        className="mx-auto block h-auto w-full"
      />
    </div>
  );
}
