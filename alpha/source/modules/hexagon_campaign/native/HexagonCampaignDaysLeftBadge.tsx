// Module ID: 16368
// Function ID: 16369
// Name: HexagonCampaignDaysLeftBadge
// Dependencies: [19, 21, 16369, 6775, 1112, 4740, 5888, 2]
// Exports: default

// Module 16368 (HexagonCampaignDaysLeftBadge)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef4740 from "module_4740" /* 4740 */;
import ClockIcon from "ClockIcon" /* 5888 */;
import Badge_Badge from "Badge/Badge" /* 6775 */;
import useHexagonCampaignDaysLeft from "useHexagonCampaignDaysLeft" /* 16369 */;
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
  const obj3 = { text: intl.formatToPlainString(_modDef4740["noGK/D"], { days: hexagonCampaignDaysLeft }) };
  const Badge = Badge_Badge.Badge;
  intl = intl2.intl;
  return <Badge type={obj3} variant={str} icon={ClockIcon.ClockIcon} />;
};
