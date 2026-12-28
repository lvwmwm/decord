// Module ID: 14533
// Function ID: 14534
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14534, 14535, 6121, 7122, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14533 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14534 from "module_14534" /* 14534 */;
import _modDef14535 from "module_14535" /* 14535 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14534 };
obj[1] = obj2;
obj[2] = { uri: _modDef14534 };
({ uri: _modDef14534 });
obj[3] = { uri: _modDef14535 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14535 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
  let items;
  let obj2;
  let resizeMode;
  let style;
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: items, resizeMode };
  FastImageDefault;
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} resizeMode={resizeMode} />;
}
