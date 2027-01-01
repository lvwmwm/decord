// Module ID: 14709
// Function ID: 14710
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14710, 14711, 6122, 7123, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14709 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14710 from "module_14710" /* 14710 */;
import _modDef14711 from "module_14711" /* 14711 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14710 };
obj[1] = obj2;
obj[2] = { uri: _modDef14710 };
({ uri: _modDef14710 });
obj[3] = { uri: _modDef14711 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14711 });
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
