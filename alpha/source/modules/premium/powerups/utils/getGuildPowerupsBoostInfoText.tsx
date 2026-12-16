// Module ID: 13666
// Function ID: 13667
// Name: getGuildPowerupsBoostInfoText
// Dependencies: [8601, 1114, 2921, 2]
// Exports: getGuildPowerupsBoostInfoText

// Module 13666 (getGuildPowerupsBoostInfoText)
import intl4 from "intl" /* 1114 */;
import _modDef2921 from "module_2921" /* 2921 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8601 */;
import size from "module_2" /* 2 */;

const BoostInfoType = GuildPowerupsConstants.BoostInfoType;
const result = size.fileFinishedImporting("modules/premium/powerups/utils/getGuildPowerupsBoostInfoText.tsx");

export function getGuildPowerupsBoostInfoText(count, type) {
  if (BoostInfoType.AVAILABLE === type) {
    const intl3 = intl4.intl;
    const obj2 = { boostCount: count };
    return intl3.formatToPlainString(_modDef2921.BdRXZA, obj2);
  } else if (BoostInfoType.SPENT === type) {
    const intl2 = intl4.intl;
    const obj = { boostCount: count };
    return intl2.formatToPlainString(_modDef2921.xvgIVG, obj);
  } else if (BoostInfoType.TOTAL === type) {
    const intl = intl4.intl;
    return intl.string(_modDef2921["/F7Z2y"]);
  }
}
