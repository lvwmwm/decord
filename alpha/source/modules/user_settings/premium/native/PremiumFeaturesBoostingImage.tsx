// Module ID: 14624
// Function ID: 14625
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14625, 14626, 6122, 7123, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14624 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14625 from "module_14625" /* 14625 */;
import _modDef14626 from "module_14626" /* 14626 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14625 };
obj[1] = obj2;
obj[2] = { uri: _modDef14625 };
({ uri: _modDef14625 });
obj[3] = { uri: _modDef14626 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14626 });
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
