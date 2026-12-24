// Module ID: 9663
// Function ID: 9664
// Name: useGameProfileOpenCritic
// Dependencies: [9664, 1114, 9665, 9666, 9667, 9668, 2]
// Exports: getOpenCriticCircleRatingColor, getOpenCriticTierImage, getOpenCriticTierText

// Module 9663 (useGameProfileOpenCritic)
import intl5 from "intl" /* 1114 */;
import OpenCriticTier from "OpenCriticTier" /* 9664 */;
import _modDef9665 from "module_9665" /* 9665 */;
import _modDef9666 from "module_9666" /* 9666 */;
import _modDef9667 from "module_9667" /* 9667 */;
import _modDef9668 from "module_9668" /* 9668 */;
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
    return _modDef9665;
  } else if (OpenCriticTier.OpenCriticTier.STRONG === tier) {
    return _modDef9666;
  } else if (OpenCriticTier.OpenCriticTier.FAIR === tier) {
    return _modDef9667;
  } else if (OpenCriticTier.OpenCriticTier.WEAK === tier) {
    return _modDef9668;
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
