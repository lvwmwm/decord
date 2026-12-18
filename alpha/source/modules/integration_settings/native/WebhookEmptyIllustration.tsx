// Module ID: 20090
// Function ID: 20091
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7052, 20091, 20092, 20093, 20094, 20095, 20096, 5360, 6051, 9349, 2]
// Exports: WebhookEmptyIllustration

// Module 20090 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5360 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _mod9349 from "module_9349" /* 9349 */;
import react from "react" /* 19 */;
import "module_20091";
import "module_20092";
import "module_20093";
import "module_20094";
import "module_20095";
import metadata from "module_20096" /* 20096 */;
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
  const obj3 = _mod9349;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
