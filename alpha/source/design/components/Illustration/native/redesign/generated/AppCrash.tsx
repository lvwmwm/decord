// Module ID: 10632
// Function ID: 10633
// Name: AppCrash
// Dependencies: [19, 21, 9167, 10633, 10634, 10635, 5193, 5903, 2]
// Exports: AppCrash, getAppCrashSource, useAppCrashSource

// Module 10632 (AppCrash)
import Fragment from "Fragment" /* 21 */;
import shared from "shared" /* 5193 */;
import FastImageDefault from "FastImage" /* 5903 */;
import _mod9167 from "module_9167" /* 9167 */;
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
  const obj = _mod9167;
  const obj2 = { dark, darker, light };
  return obj.getIllustrationSource(theme, obj2);
}
export function useAppCrashSource() {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9167;
  const obj3 = { dark, darker, light };
  return obj2.getIllustrationSource(theme, obj3);
}
export function AppCrash(arg0) {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9167;
  const obj3 = { dark, darker, light };
  const illustrationSource = obj2.getIllustrationSource(theme, obj3);
  FastImageDefault;
  const merged = Object.assign(arg0);
  return <tmp2 source={illustrationSource} />;
}
