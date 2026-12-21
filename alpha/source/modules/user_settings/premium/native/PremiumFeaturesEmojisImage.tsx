// Module ID: 14401
// Function ID: 14402
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14402, 14403, 6023, 7024, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14401 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14402 from "module_14402" /* 14402 */;
import _modDef14403 from "module_14403" /* 14403 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14402 };
obj[1] = obj2;
obj[2] = { uri: _modDef14402 };
({ uri: _modDef14402 });
obj[3] = { uri: _modDef14403 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14403 });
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
