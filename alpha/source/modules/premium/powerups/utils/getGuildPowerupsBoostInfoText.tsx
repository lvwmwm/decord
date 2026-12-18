// Module ID: 13757
// Function ID: 13758
// Name: getGuildPowerupsBoostInfoText
// Dependencies: [8626, 1114, 2932, 2]
// Exports: getGuildPowerupsBoostInfoText

// Module 13757 (getGuildPowerupsBoostInfoText)
import intl4 from "intl" /* 1114 */;
import _modDef2932 from "module_2932" /* 2932 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8626 */;
import size from "module_2" /* 2 */;

const BoostInfoType = GuildPowerupsConstants.BoostInfoType;
const result = size.fileFinishedImporting("modules/premium/powerups/utils/getGuildPowerupsBoostInfoText.tsx");

export function getGuildPowerupsBoostInfoText(count, type) {
  if (BoostInfoType.AVAILABLE === type) {
    const intl3 = intl4.intl;
    const obj2 = { boostCount: count };
    return intl3.formatToPlainString(_modDef2932.BdRXZA, obj2);
  } else if (BoostInfoType.SPENT === type) {
    const intl2 = intl4.intl;
    const obj = { boostCount: count };
    return intl2.formatToPlainString(_modDef2932.xvgIVG, obj);
  } else if (BoostInfoType.TOTAL === type) {
    const intl = intl4.intl;
    return intl.string(_modDef2932["/F7Z2y"]);
  }
}
