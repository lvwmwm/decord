// Module ID: 9572
// Function ID: 9573
// Name: useGameProfileOpenCritic
// Dependencies: [9573, 1114, 9574, 9575, 9576, 9577, 2]
// Exports: getOpenCriticCircleRatingColor, getOpenCriticTierImage, getOpenCriticTierText

// Module 9572 (useGameProfileOpenCritic)
import intl5 from "intl" /* 1114 */;
import OpenCriticTier from "OpenCriticTier" /* 9573 */;
import _modDef9574 from "module_9574" /* 9574 */;
import _modDef9575 from "module_9575" /* 9575 */;
import _modDef9576 from "module_9576" /* 9576 */;
import _modDef9577 from "module_9577" /* 9577 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_profile/hooks/useGameProfileOpenCritic.tsx");

export function getOpenCriticTierText(tier) {
  if (OpenCriticTier.OpenCriticTier.MIGHTY === tier) {
    const intl4 = tmp(1114).intl;
    return intl4.string(intl5.t.aZej2g);
  } else if (OpenCriticTier.OpenCriticTier.STRONG === tier) {
    const intl3 = tmp(1114).intl;
    return intl3.string(intl5.t.MLxnSg);
  } else if (OpenCriticTier.OpenCriticTier.FAIR === tier) {
    const intl2 = tmp(1114).intl;
    return intl2.string(intl5.t["3f19KA"]);
  } else if (OpenCriticTier.OpenCriticTier.WEAK === tier) {
    const intl = tmp(1114).intl;
    return intl.string(intl5.t.jtVgSh);
  }
}
export function getOpenCriticTierImage(tier) {
  if (OpenCriticTier.OpenCriticTier.MIGHTY === tier) {
    return _modDef9574;
  } else if (OpenCriticTier.OpenCriticTier.STRONG === tier) {
    return _modDef9575;
  } else if (OpenCriticTier.OpenCriticTier.FAIR === tier) {
    return _modDef9576;
  } else if (OpenCriticTier.OpenCriticTier.WEAK === tier) {
    return _modDef9577;
  }
}
export function getOpenCriticCircleRatingColor(tier) {
  let foregroundColor = "#fc430a";
  if (OpenCriticTier.OpenCriticTier.MIGHTY !== tier) {
    foregroundColor = "#9e00b4";
    if (OpenCriticTier.OpenCriticTier.STRONG !== tier) {
      foregroundColor = "#4aa1ce";
      if (OpenCriticTier.OpenCriticTier.FAIR !== tier) {
        foregroundColor = "";
        if (OpenCriticTier.OpenCriticTier.WEAK === tier) {
          foregroundColor = "#80b06a";
        }
      }
    }
  }
  return { foregroundColor, backgroundColor: "#2e2e2e" };
}
