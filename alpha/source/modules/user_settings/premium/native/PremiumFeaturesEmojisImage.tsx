// Module ID: 14115
// Function ID: 14116
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14116, 14117, 5958, 6956, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14115 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _modDef14116 from "module_14116" /* 14116 */;
import _modDef14117 from "module_14117" /* 14117 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14116 };
obj[1] = obj2;
obj[2] = { uri: _modDef14116 };
({ uri: _modDef14116 });
obj[3] = { uri: _modDef14117 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14117 });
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
