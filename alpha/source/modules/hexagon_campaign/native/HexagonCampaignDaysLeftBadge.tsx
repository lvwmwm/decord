// Module ID: 16571
// Function ID: 16572
// Name: HexagonCampaignDaysLeftBadge
// Dependencies: [19, 21, 16572, 6819, 1113, 4724, 5929, 2]
// Exports: default

// Module 16571 (HexagonCampaignDaysLeftBadge)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef4724 from "module_4724" /* 4724 */;
import ClockIcon from "ClockIcon" /* 5929 */;
import Badge_Badge from "Badge/Badge" /* 6819 */;
import useHexagonCampaignDaysLeft from "useHexagonCampaignDaysLeft" /* 16572 */;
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
  const obj3 = { text: intl.formatToPlainString(_modDef4724["noGK/D"], { days: hexagonCampaignDaysLeft }) };
  const Badge = Badge_Badge.Badge;
  intl = intl2.intl;
  return <Badge type={obj3} variant={str} icon={ClockIcon.ClockIcon} />;
};
