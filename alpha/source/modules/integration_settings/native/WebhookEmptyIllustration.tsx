// Module ID: 20175
// Function ID: 20176
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7122, 20176, 20177, 20178, 20179, 20180, 20181, 5431, 6121, 9437, 2]
// Exports: WebhookEmptyIllustration

// Module 20175 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9437 from "module_9437" /* 9437 */;
import react from "react" /* 19 */;
import "module_20176";
import "module_20177";
import "module_20178";
import "module_20179";
import "module_20180";
import metadata from "module_20181" /* 20181 */;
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
  const obj3 = _mod9437;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
