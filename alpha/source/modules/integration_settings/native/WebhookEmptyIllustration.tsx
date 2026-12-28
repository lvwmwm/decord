// Module ID: 20196
// Function ID: 20197
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7122, 20197, 20198, 20199, 20200, 20201, 20202, 5431, 6121, 9441, 2]
// Exports: WebhookEmptyIllustration

// Module 20196 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9441 from "module_9441" /* 9441 */;
import react from "react" /* 19 */;
import "module_20197";
import "module_20198";
import "module_20199";
import "module_20200";
import "module_20201";
import metadata from "module_20202" /* 20202 */;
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
  const obj3 = _mod9441;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
