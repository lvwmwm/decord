// Module ID: 13874
// Function ID: 13875
// Name: getGuildPowerupsBoostInfoText
// Dependencies: [8598, 1114, 2902, 2]
// Exports: getGuildPowerupsBoostInfoText

// Module 13874 (getGuildPowerupsBoostInfoText)
import intl4 from "intl" /* 1114 */;
import _modDef2902 from "module_2902" /* 2902 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8598 */;
import size from "module_2" /* 2 */;

const BoostInfoType = GuildPowerupsConstants.BoostInfoType;
const result = size.fileFinishedImporting("modules/premium/powerups/utils/getGuildPowerupsBoostInfoText.tsx");

export function getGuildPowerupsBoostInfoText(count, type) {
  if (BoostInfoType.AVAILABLE === type) {
    const intl3 = intl4.intl;
    const obj2 = { boostCount: count };
    return intl3.formatToPlainString(_modDef2902.BdRXZA, obj2);
  } else if (BoostInfoType.SPENT === type) {
    const intl2 = intl4.intl;
    const obj = { boostCount: count };
    return intl2.formatToPlainString(_modDef2902.xvgIVG, obj);
  } else if (BoostInfoType.TOTAL === type) {
    const intl = intl4.intl;
    return intl.string(_modDef2902["/F7Z2y"]);
  }
}
