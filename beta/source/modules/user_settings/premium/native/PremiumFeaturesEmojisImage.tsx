// Module ID: 14028
// Function ID: 14029
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14029, 14030, 5906, 6902, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14028 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef14029 from "module_14029" /* 14029 */;
import _modDef14030 from "module_14030" /* 14030 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14029 };
obj[1] = obj2;
obj[2] = { uri: _modDef14029 };
({ uri: _modDef14029 });
obj[3] = { uri: _modDef14030 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14030 });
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
