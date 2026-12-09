// Module ID: 10668
// Function ID: 10669
// Name: AppCrash
// Dependencies: [19, 21, 9168, 10669, 10670, 10671, 5193, 5904, 2]
// Exports: AppCrash, getAppCrashSource, useAppCrashSource

// Module 10668 (AppCrash)
import Fragment from "Fragment" /* 21 */;
import shared from "shared" /* 5193 */;
import FastImageDefault from "FastImage" /* 5904 */;
import _mod9168 from "module_9168" /* 9168 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

function dark() {
  return require("AssetRegistry");
}
function darker() {
  return require("AssetRegistry");
}
function light() {
  return require("AssetRegistry");
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/AppCrash.tsx");

export function getAppCrashSource(theme) {
  const obj = _mod9168;
  const obj2 = { dark, darker, light };
  return obj.getIllustrationSource(theme, obj2);
}
export function useAppCrashSource() {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9168;
  const obj3 = { dark, darker, light };
  return obj2.getIllustrationSource(theme, obj3);
}
export function AppCrash(arg0) {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9168;
  const obj3 = { dark, darker, light };
  const illustrationSource = obj2.getIllustrationSource(theme, obj3);
  FastImageDefault;
  const merged = Object.assign(arg0);
  return <tmp2 source={illustrationSource} />;
}
