// Module ID: 14718
// Function ID: 14719
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14719, 14720, 6122, 7123, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14718 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14719 from "module_14719" /* 14719 */;
import _modDef14720 from "module_14720" /* 14720 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14719 };
obj[1] = obj2;
obj[2] = { uri: _modDef14719 };
({ uri: _modDef14719 });
obj[3] = { uri: _modDef14720 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14720 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesBoostingImage.tsx");

export function PremiumFeaturesBoostingImage(arg0) {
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
