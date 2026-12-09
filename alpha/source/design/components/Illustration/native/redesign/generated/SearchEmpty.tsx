// Module ID: 11077
// Function ID: 11078
// Name: SearchEmpty
// Dependencies: [19, 21, 9192, 11078, 11079, 11080, 5211, 5921, 2]
// Exports: SearchEmpty, getSearchEmptySource, useSearchEmptySource

// Module 11077 (SearchEmpty)
import Fragment from "Fragment" /* 21 */;
import shared from "shared" /* 5211 */;
import FastImageDefault from "FastImage" /* 5921 */;
import _mod9192 from "module_9192" /* 9192 */;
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
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/SearchEmpty.tsx");

export function getSearchEmptySource(theme) {
  const obj = _mod9192;
  const obj2 = { dark, darker, light };
  return obj.getIllustrationSource(theme, obj2);
}
export function useSearchEmptySource() {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9192;
  const obj3 = { dark, darker, light };
  return obj2.getIllustrationSource(theme, obj3);
}
export function SearchEmpty(arg0) {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9192;
  const obj3 = { dark, darker, light };
  const illustrationSource = obj2.getIllustrationSource(theme, obj3);
  FastImageDefault;
  const merged = Object.assign(arg0);
  return <tmp2 source={illustrationSource} />;
}
