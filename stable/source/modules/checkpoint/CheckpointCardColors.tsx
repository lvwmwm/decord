// Module ID: 6480
// Function ID: 6481
// Name: CheckpointCardColors
// Dependencies: [6481, 6482, 6483, 6484, 6485, 6486, 6487, 6488, 6489, 6490, 6491, 6492, 6493, 6494, 6495, 6496, 6497, 6498, 6478, 6499, 2]
// Exports: getCardColors, getCharacterCardColorPalette

// Module 6480 (CheckpointCardColors)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6478 */;
import _modDef6481 from "module_6481" /* 6481 */;
import _modDef6482 from "module_6482" /* 6482 */;
import _modDef6483 from "module_6483" /* 6483 */;
import _modDef6484 from "module_6484" /* 6484 */;
import _modDef6485 from "module_6485" /* 6485 */;
import _modDef6486 from "module_6486" /* 6486 */;
import _modDef6487 from "module_6487" /* 6487 */;
import _modDef6488 from "module_6488" /* 6488 */;
import _modDef6489 from "module_6489" /* 6489 */;
import _modDef6490 from "module_6490" /* 6490 */;
import _modDef6491 from "module_6491" /* 6491 */;
import _modDef6492 from "module_6492" /* 6492 */;
import _modDef6493 from "module_6493" /* 6493 */;
import _modDef6494 from "module_6494" /* 6494 */;
import _modDef6495 from "module_6495" /* 6495 */;
import _modDef6496 from "module_6496" /* 6496 */;
import _modDef6497 from "module_6497" /* 6497 */;
import _modDef6498 from "module_6498" /* 6498 */;
import CheckpointTraitConfig from "CheckpointTraitConfig" /* 6499 */;
import size from "module_2" /* 2 */;

const obj = { primaryBackgroundColor: "#7D53DE", secondaryBackgroundColor: "#BCB1D5", tertiaryBackgroundColor: "#CFC3EB", shadowColor: "#411D96", backgroundGradientStartColor: "#2F156B", recapCardBackgroundImage: _modDef6481, clydeLogoImage: _modDef6482, clydeLogoStaticImage: _modDef6483 };
const obj2 = { primaryBackgroundColor: "#34E2F1", secondaryBackgroundColor: "#94CCD1", tertiaryBackgroundColor: "#A5E3E9", shadowColor: "#0C9BA7", backgroundGradientStartColor: "#12606D", recapCardBackgroundImage: _modDef6484, clydeLogoImage: _modDef6485, clydeLogoStaticImage: _modDef6486 };
const obj3 = { primaryBackgroundColor: "#FF4CD2", secondaryBackgroundColor: "#D5A9D6", tertiaryBackgroundColor: "#E9BBE9", shadowColor: "#B20086", backgroundGradientStartColor: "#80005F", recapCardBackgroundImage: _modDef6487, clydeLogoImage: _modDef6488, clydeLogoStaticImage: _modDef6489 };
const obj4 = { primaryBackgroundColor: "#35ED7E", secondaryBackgroundColor: "#B2C5B1", tertiaryBackgroundColor: "#B5DCB3", shadowColor: "#0FA44A", backgroundGradientStartColor: "#0A7535", recapCardBackgroundImage: _modDef6490, clydeLogoImage: _modDef6491, clydeLogoStaticImage: _modDef6492 };
const obj5 = { primaryBackgroundColor: "#EF3054", secondaryBackgroundColor: "#E5A1AE", tertiaryBackgroundColor: "#F6AFBC", shadowColor: "#A60D2A", backgroundGradientStartColor: "#76091E", recapCardBackgroundImage: _modDef6493, clydeLogoImage: _modDef6494, clydeLogoStaticImage: _modDef6495 };
const obj6 = { primaryBackgroundColor: "#FFE047", secondaryBackgroundColor: "#E6CBA8", tertiaryBackgroundColor: "#FFE0B8", shadowColor: "#B29400", backgroundGradientStartColor: "#806A00", recapCardBackgroundImage: _modDef6496, clydeLogoImage: _modDef6497, clydeLogoStaticImage: _modDef6498 };
let closure_3 = { [CheckpointCardColorPalette.CheckpointCardColorPalette.NONE]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.CYAN]: obj2, [CheckpointCardColorPalette.CheckpointCardColorPalette.PURPLE]: obj, [CheckpointCardColorPalette.CheckpointCardColorPalette.PINK]: obj3, [CheckpointCardColorPalette.CheckpointCardColorPalette.GREEN]: obj4, [CheckpointCardColorPalette.CheckpointCardColorPalette.RED]: obj5, [CheckpointCardColorPalette.CheckpointCardColorPalette.YELLOW]: obj6 };
const result = size.fileFinishedImporting("modules/checkpoint/CheckpointCardColors.tsx");

export function getCharacterCardColorPalette(stateFromStores) {
  let NONE;
  if (null == stateFromStores) {
    NONE = CheckpointCardColorPalette.CheckpointCardColorPalette.NONE;
  } else {
    NONE = CheckpointTraitConfig.CHECKPOINT_BASE_TO_CARD_COLOR_PALETTE[stateFromStores.base];
    const tmp = require;
    if (NONE == null) {
      NONE = tmp(6478).CheckpointCardColorPalette.NONE;
    }
  }
  return NONE;
}
export function getCardColors(characterCardColorPalette) {
  let tmp = closure_3[characterCardColorPalette];
  if (tmp == null) {
    tmp = obj2;
  }
  return tmp;
}
