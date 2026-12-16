// Module ID: 16724
// Function ID: 16725
// Name: Blocked
// Dependencies: [19, 21, 9170, 16725, 16726, 16727, 5195, 5906, 2]
// Exports: Blocked, getBlockedSource, useBlockedSource

// Module 16724 (Blocked)
import Fragment from "Fragment" /* 21 */;
import shared from "shared" /* 5195 */;
import FastImageDefault from "FastImage" /* 5906 */;
import _mod9170 from "module_9170" /* 9170 */;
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
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Blocked.tsx");

export function getBlockedSource(theme) {
  const obj = _mod9170;
  const obj2 = { dark, darker, light };
  return obj.getIllustrationSource(theme, obj2);
}
export function useBlockedSource() {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9170;
  const obj3 = { dark, darker, light };
  return obj2.getIllustrationSource(theme, obj3);
}
export function Blocked(arg0) {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9170;
  const obj3 = { dark, darker, light };
  const illustrationSource = obj2.getIllustrationSource(theme, obj3);
  FastImageDefault;
  const merged = Object.assign(arg0);
  return <tmp2 source={illustrationSource} />;
}
