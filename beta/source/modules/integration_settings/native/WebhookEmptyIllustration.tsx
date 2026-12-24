// Module ID: 20173
// Function ID: 20174
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7120, 20174, 20175, 20176, 20177, 20178, 20179, 5429, 6119, 9435, 2]
// Exports: WebhookEmptyIllustration

// Module 20173 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5429 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _mod9435 from "module_9435" /* 9435 */;
import react from "react" /* 19 */;
import "module_20174";
import "module_20175";
import "module_20176";
import "module_20177";
import "module_20178";
import metadata from "module_20179" /* 20179 */;
import size from "module_2" /* 2 */;

const dark = () => {
  const obj2 = { 1: null, 2: null, 3: { uri: metadata } };
  const obj3 = { uri: metadata };
  obj2[1] = obj3;
  const obj4 = { uri: metadata };
  obj2[3] = obj4;
  obj = react_native;
  return obj.getAssetSource(obj2);
};
const jsx = Fragment.jsx;
let obj = { dark, darker: dark, light: dark };
const result = size.fileFinishedImporting("modules/integration_settings/native/WebhookEmptyIllustration.tsx");

export function WebhookEmptyIllustration(arg0) {
  obj = native;
  const theme = obj.useThemeContext().theme;
  FastImageDefault;
  const merged = Object.assign(arg0);
  const obj3 = _mod9435;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
