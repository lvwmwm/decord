// Module ID: 14026
// Function ID: 14027
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14027, 14028, 5904, 6900, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14026 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef14027 from "module_14027" /* 14027 */;
import _modDef14028 from "module_14028" /* 14028 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14027 };
obj[1] = obj2;
obj[2] = { uri: _modDef14027 };
({ uri: _modDef14027 });
obj[3] = { uri: _modDef14028 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14028 });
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
