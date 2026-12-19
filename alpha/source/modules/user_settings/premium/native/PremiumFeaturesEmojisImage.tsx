// Module ID: 14355
// Function ID: 14356
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14356, 14357, 6023, 7024, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14355 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14356 from "module_14356" /* 14356 */;
import _modDef14357 from "module_14357" /* 14357 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14356 };
obj[1] = obj2;
obj[2] = { uri: _modDef14356 };
({ uri: _modDef14356 });
obj[3] = { uri: _modDef14357 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14357 });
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
