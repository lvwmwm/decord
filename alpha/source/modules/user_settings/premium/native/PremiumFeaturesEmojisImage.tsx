// Module ID: 14520
// Function ID: 14521
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14521, 14522, 6121, 7122, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14520 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14521 from "module_14521" /* 14521 */;
import _modDef14522 from "module_14522" /* 14522 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14521 };
obj[1] = obj2;
obj[2] = { uri: _modDef14521 };
({ uri: _modDef14521 });
obj[3] = { uri: _modDef14522 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14522 });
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
