// Module ID: 16106
// Function ID: 16107
// Name: HexagonCampaignDaysLeftBadge
// Dependencies: [19, 21, 16107, 6160, 1112, 4664, 5753, 2]
// Exports: default

// Module 16106 (HexagonCampaignDaysLeftBadge)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef4664 from "module_4664" /* 4664 */;
import ClockIcon from "ClockIcon" /* 5753 */;
import Badge_Badge from "Badge/Badge" /* 6160 */;
import useHexagonCampaignDaysLeft from "useHexagonCampaignDaysLeft" /* 16107 */;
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
  const obj3 = { text: intl.formatToPlainString(_modDef4664["noGK/D"], { days: hexagonCampaignDaysLeft }) };
  const Badge = Badge_Badge.Badge;
  intl = intl2.intl;
  return <Badge type={obj3} variant={str} icon={ClockIcon.ClockIcon} />;
};
