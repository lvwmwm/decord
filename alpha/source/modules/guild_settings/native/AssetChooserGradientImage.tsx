// Module ID: 20398
// Function ID: 20399
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20399, 20400, 5907, 6903, 2]
// Exports: AssetChooserGradientImage

// Module 20398 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5907 */;
import react_native from "react-native" /* 6903 */;
import _modDef20399 from "module_20399" /* 20399 */;
import _modDef20400 from "module_20400" /* 20400 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20399 };
obj[1] = obj2;
obj[2] = { uri: _modDef20399 };
({ uri: _modDef20399 });
obj[3] = { uri: _modDef20400 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20400 });
const result = size.fileFinishedImporting("modules/guild_settings/native/AssetChooserGradientImage.tsx");

export function AssetChooserGradientImage(arg0) {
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
