// Module ID: 16810
// Function ID: 16811
// Name: HexagonCampaignDaysLeftBadge
// Dependencies: [19, 21, 16811, 6943, 1114, 4835, 6049, 2]
// Exports: default

// Module 16810 (HexagonCampaignDaysLeftBadge)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4835 from "module_4835" /* 4835 */;
import ClockIcon from "ClockIcon" /* 6049 */;
import Badge_Badge from "Badge/Badge" /* 6943 */;
import useHexagonCampaignDaysLeft from "useHexagonCampaignDaysLeft" /* 16811 */;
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
  const obj3 = { text: intl.formatToPlainString(_modDef4835["noGK/D"], { days: hexagonCampaignDaysLeft }) };
  const Badge = Badge_Badge.Badge;
  intl = intl2.intl;
  return <Badge type={obj3} variant={str} icon={ClockIcon.ClockIcon} />;
};
