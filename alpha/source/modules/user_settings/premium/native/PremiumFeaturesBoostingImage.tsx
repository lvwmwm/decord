// Module ID: 14542
// Function ID: 14543
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14543, 14544, 6121, 7122, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14542 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14543 from "module_14543" /* 14543 */;
import _modDef14544 from "module_14544" /* 14544 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14543 };
obj[1] = obj2;
obj[2] = { uri: _modDef14543 };
({ uri: _modDef14543 });
obj[3] = { uri: _modDef14544 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14544 });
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
