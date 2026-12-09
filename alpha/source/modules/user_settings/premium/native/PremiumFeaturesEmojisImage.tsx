// Module ID: 14058
// Function ID: 14059
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14059, 14060, 5921, 6917, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14058 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef14059 from "module_14059" /* 14059 */;
import _modDef14060 from "module_14060" /* 14060 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14059 };
obj[1] = obj2;
obj[2] = { uri: _modDef14059 };
({ uri: _modDef14059 });
obj[3] = { uri: _modDef14060 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14060 });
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
