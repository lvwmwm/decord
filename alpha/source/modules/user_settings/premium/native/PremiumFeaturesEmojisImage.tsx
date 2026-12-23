// Module ID: 14518
// Function ID: 14519
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14519, 14520, 6119, 7120, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14518 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef14519 from "module_14519" /* 14519 */;
import _modDef14520 from "module_14520" /* 14520 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14519 };
obj[1] = obj2;
obj[2] = { uri: _modDef14519 };
({ uri: _modDef14519 });
obj[3] = { uri: _modDef14520 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14520 });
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
