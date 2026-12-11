// Module ID: 14098
// Function ID: 14099
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14099, 14100, 5955, 6951, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14098 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef14099 from "module_14099" /* 14099 */;
import _modDef14100 from "module_14100" /* 14100 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14099 };
obj[1] = obj2;
obj[2] = { uri: _modDef14099 };
({ uri: _modDef14099 });
obj[3] = { uri: _modDef14100 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14100 });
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
