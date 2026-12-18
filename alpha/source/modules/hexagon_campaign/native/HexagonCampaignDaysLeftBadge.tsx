// Module ID: 16968
// Function ID: 16969
// Name: HexagonCampaignDaysLeftBadge
// Dependencies: [19, 21, 16969, 6968, 1114, 4846, 6073, 2]
// Exports: default

// Module 16968 (HexagonCampaignDaysLeftBadge)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef4846 from "module_4846" /* 4846 */;
import ClockIcon from "ClockIcon" /* 6073 */;
import Badge_Badge from "Badge/Badge" /* 6968 */;
import useHexagonCampaignDaysLeft from "useHexagonCampaignDaysLeft" /* 16969 */;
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
  const obj3 = { text: intl.formatToPlainString(_modDef4846["noGK/D"], { days: hexagonCampaignDaysLeft }) };
  const Badge = Badge_Badge.Badge;
  intl = intl2.intl;
  return <Badge type={obj3} variant={str} icon={ClockIcon.ClockIcon} />;
};
