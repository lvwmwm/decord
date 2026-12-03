// Module ID: 13862
// Function ID: 13863
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 13863, 13864, 5866, 6859, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 13862 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef13863 from "module_13863" /* 13863 */;
import _modDef13864 from "module_13864" /* 13864 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13863 };
obj[1] = obj2;
obj[2] = { uri: _modDef13863 };
({ uri: _modDef13863 });
obj[3] = { uri: _modDef13864 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef13864 });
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
