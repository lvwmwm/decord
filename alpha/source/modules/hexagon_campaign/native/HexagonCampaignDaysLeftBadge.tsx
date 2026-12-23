// Module ID: 17147
// Function ID: 17148
// Name: HexagonCampaignDaysLeftBadge
// Dependencies: [19, 21, 17148, 7036, 1114, 4881, 6141, 2]
// Exports: default

// Module 17147 (HexagonCampaignDaysLeftBadge)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4881 from "module_4881" /* 4881 */;
import ClockIcon from "ClockIcon" /* 6141 */;
import Badge_Badge from "Badge/Badge" /* 7036 */;
import useHexagonCampaignDaysLeft from "useHexagonCampaignDaysLeft" /* 17148 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignDaysLeftBadge.tsx");

export default function HexagonCampaignDaysLeftBadge(variant) {
  let intl;
  let str = variant.variant;
  const perk = variant.perk;
  if (str === undefined) {
    str = "secondary";
  }
  const obj = useHexagonCampaignDaysLeft;
  const hexagonCampaignDaysLeft = obj.useHexagonCampaignDaysLeft(perk);
  const obj3 = { text: intl.formatToPlainString(_modDef4881["noGK/D"], { days: hexagonCampaignDaysLeft }) };
  const Badge = Badge_Badge.Badge;
  intl = intl2.intl;
  return <Badge type={obj3} variant={str} icon={ClockIcon.ClockIcon} />;
};
