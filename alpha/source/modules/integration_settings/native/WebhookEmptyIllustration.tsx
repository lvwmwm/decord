// Module ID: 20191
// Function ID: 20192
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7122, 20192, 20193, 20194, 20195, 20196, 20197, 5431, 6121, 9440, 2]
// Exports: WebhookEmptyIllustration

// Module 20191 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9440 from "module_9440" /* 9440 */;
import react from "react" /* 19 */;
import "module_20192";
import "module_20193";
import "module_20194";
import "module_20195";
import "module_20196";
import metadata from "module_20197" /* 20197 */;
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
  const obj3 = _mod9440;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
