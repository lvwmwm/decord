// Module ID: 16615
// Function ID: 16616
// Name: HexagonCampaignDaysLeftBadge
// Dependencies: [19, 21, 16616, 6833, 1113, 4729, 5943, 2]
// Exports: default

// Module 16615 (HexagonCampaignDaysLeftBadge)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef4729 from "module_4729" /* 4729 */;
import ClockIcon from "ClockIcon" /* 5943 */;
import Badge_Badge from "Badge/Badge" /* 6833 */;
import useHexagonCampaignDaysLeft from "useHexagonCampaignDaysLeft" /* 16616 */;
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
  const obj3 = { text: intl.formatToPlainString(_modDef4729["noGK/D"], { days: hexagonCampaignDaysLeft }) };
  const Badge = Badge_Badge.Badge;
  intl = intl2.intl;
  return <Badge type={obj3} variant={str} icon={ClockIcon.ClockIcon} />;
};
