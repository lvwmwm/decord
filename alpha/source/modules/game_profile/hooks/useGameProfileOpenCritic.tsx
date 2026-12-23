// Module ID: 9660
// Function ID: 9661
// Name: useGameProfileOpenCritic
// Dependencies: [9661, 1114, 9662, 9663, 9664, 9665, 2]
// Exports: getOpenCriticCircleRatingColor, getOpenCriticTierImage, getOpenCriticTierText

// Module 9660 (useGameProfileOpenCritic)
import intl5 from "intl" /* 1114 */;
import OpenCriticTier from "OpenCriticTier" /* 9661 */;
import _modDef9662 from "module_9662" /* 9662 */;
import _modDef9663 from "module_9663" /* 9663 */;
import _modDef9664 from "module_9664" /* 9664 */;
import _modDef9665 from "module_9665" /* 9665 */;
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
    return _modDef9662;
  } else if (OpenCriticTier.OpenCriticTier.STRONG === tier) {
    return _modDef9663;
  } else if (OpenCriticTier.OpenCriticTier.FAIR === tier) {
    return _modDef9664;
  } else if (OpenCriticTier.OpenCriticTier.WEAK === tier) {
    return _modDef9665;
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
