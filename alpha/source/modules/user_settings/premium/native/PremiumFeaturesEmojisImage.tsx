// Module ID: 14255
// Function ID: 14256
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14256, 14257, 6042, 7042, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14255 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef14256 from "module_14256" /* 14256 */;
import _modDef14257 from "module_14257" /* 14257 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14256 };
obj[1] = obj2;
obj[2] = { uri: _modDef14256 };
({ uri: _modDef14256 });
obj[3] = { uri: _modDef14257 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14257 });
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
