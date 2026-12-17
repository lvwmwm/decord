// Module ID: 20005
// Function ID: 20006
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7042, 20006, 20007, 20008, 20009, 20010, 20011, 5375, 6042, 9333, 2]
// Exports: WebhookEmptyIllustration

// Module 20005 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5375 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _mod9333 from "module_9333" /* 9333 */;
import react from "react" /* 19 */;
import "module_20006";
import "module_20007";
import "module_20008";
import "module_20009";
import "module_20010";
import metadata from "module_20011" /* 20011 */;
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
  const obj3 = _mod9333;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
