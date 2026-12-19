// Module ID: 20047
// Function ID: 20048
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7024, 20048, 20049, 20050, 20051, 20052, 20053, 5332, 6023, 9321, 2]
// Exports: WebhookEmptyIllustration

// Module 20047 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5332 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _mod9321 from "module_9321" /* 9321 */;
import react from "react" /* 19 */;
import "module_20048";
import "module_20049";
import "module_20050";
import "module_20051";
import "module_20052";
import metadata from "module_20053" /* 20053 */;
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
  const obj3 = _mod9321;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
