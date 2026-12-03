// Module ID: 13859
// Function ID: 13860
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 13860, 13861, 5866, 6859, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 13859 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef13860 from "module_13860" /* 13860 */;
import _modDef13861 from "module_13861" /* 13861 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13860 };
obj[1] = obj2;
obj[2] = { uri: _modDef13860 };
({ uri: _modDef13860 });
obj[3] = { uri: _modDef13861 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef13861 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesProfilesImage.tsx");

export function PremiumFeaturesProfilesImage(arg0) {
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
