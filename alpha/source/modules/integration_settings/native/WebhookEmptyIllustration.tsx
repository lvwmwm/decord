// Module ID: 20258
// Function ID: 20259
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7123, 20259, 20260, 20261, 20262, 20263, 20264, 5431, 6122, 9439, 2]
// Exports: WebhookEmptyIllustration

// Module 20258 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _mod9439 from "module_9439" /* 9439 */;
import react from "react" /* 19 */;
import "module_20259";
import "module_20260";
import "module_20261";
import "module_20262";
import "module_20263";
import metadata from "module_20264" /* 20264 */;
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
  const obj3 = _mod9439;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
