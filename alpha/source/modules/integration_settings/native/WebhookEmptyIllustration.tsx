// Module ID: 19974
// Function ID: 19975
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7027, 19975, 19976, 19977, 19978, 19979, 19980, 5370, 6027, 9323, 2]
// Exports: WebhookEmptyIllustration

// Module 19974 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5370 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _mod9323 from "module_9323" /* 9323 */;
import react from "react" /* 19 */;
import "module_19975";
import "module_19976";
import "module_19977";
import "module_19978";
import "module_19979";
import metadata from "module_19980" /* 19980 */;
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
  const obj3 = _mod9323;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
