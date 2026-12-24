// Module ID: 6846
// Function ID: 6847
// Name: CopyRefreshV3Split
// Dependencies: [1114, 6847, 2]
// Exports: enableCopyRefreshV3Splits, getCopyRefreshV3SplitOverride, pickCopyRefreshV3Split

// Module 6846 (CopyRefreshV3Split)
import intl from "intl" /* 1114 */;
import CopyRefreshV2Locale from "CopyRefreshV2Locale" /* 6847 */;
import size from "module_2" /* 2 */;

let c2 = false;
const result = size.fileFinishedImporting("modules/copy_experiments/copy_refresh_v2/CopyRefreshV3Split.tsx");

export function enableCopyRefreshV3Splits() {
  c2 = true;
}
export function pickCopyRefreshV3Split(AbxKtv, Cqw_LE) {
  let tmp = AbxKtv;
  if (c2) {
    tmp = AbxKtv;
    if (intl.intl.currentLocale === CopyRefreshV2Locale.COPY_REFRESH_V2_LOCALE) {
      tmp = Cqw_LE;
    }
  }
  return tmp;
}
export function getCopyRefreshV3SplitOverride(arg0) {
  let tmp;
  if (c2) {
    if (intl.intl.currentLocale === CopyRefreshV2Locale.COPY_REFRESH_V2_LOCALE) {
      tmp = arg0;
    }
  }
  return tmp;
}
