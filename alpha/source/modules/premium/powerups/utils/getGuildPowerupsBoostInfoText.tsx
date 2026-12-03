// Module ID: 13301
// Function ID: 13302
// Name: getGuildPowerupsBoostInfoText
// Dependencies: [8419, 1112, 2935, 2]
// Exports: getGuildPowerupsBoostInfoText

// Module 13301 (getGuildPowerupsBoostInfoText)
import intl4 from "intl" /* 1112 */;
import _modDef2935 from "module_2935" /* 2935 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8419 */;
import size from "module_2" /* 2 */;

const BoostInfoType = GuildPowerupsConstants.BoostInfoType;
const result = size.fileFinishedImporting("modules/premium/powerups/utils/getGuildPowerupsBoostInfoText.tsx");

export function getGuildPowerupsBoostInfoText(count, type) {
  if (BoostInfoType.AVAILABLE === type) {
    const intl3 = intl4.intl;
    const obj2 = { boostCount: count };
    return intl3.formatToPlainString(_modDef2935.BdRXZA, obj2);
  } else if (BoostInfoType.SPENT === type) {
    const intl2 = intl4.intl;
    const obj = { boostCount: count };
    return intl2.formatToPlainString(_modDef2935.xvgIVG, obj);
  } else if (BoostInfoType.TOTAL === type) {
    const intl = intl4.intl;
    return intl.string(_modDef2935["/F7Z2y"]);
  }
}
