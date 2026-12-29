// Module ID: 14597
// Function ID: 14598
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14598, 14599, 6122, 7123, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14597 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14598 from "module_14598" /* 14598 */;
import _modDef14599 from "module_14599" /* 14599 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14598 };
obj[1] = obj2;
obj[2] = { uri: _modDef14598 };
({ uri: _modDef14598 });
obj[3] = { uri: _modDef14599 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14599 });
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
