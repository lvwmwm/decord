// Module ID: 14107
// Function ID: 14108
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14108, 14109, 5955, 6951, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14107 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef14108 from "module_14108" /* 14108 */;
import _modDef14109 from "module_14109" /* 14109 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14108 };
obj[1] = obj2;
obj[2] = { uri: _modDef14108 };
({ uri: _modDef14108 });
obj[3] = { uri: _modDef14109 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14109 });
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
