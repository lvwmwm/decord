// Module ID: 14132
// Function ID: 14133
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14133, 14134, 5958, 6957, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14132 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef14133 from "module_14133" /* 14133 */;
import _modDef14134 from "module_14134" /* 14134 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14133 };
obj[1] = obj2;
obj[2] = { uri: _modDef14133 };
({ uri: _modDef14133 });
obj[3] = { uri: _modDef14134 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14134 });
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
