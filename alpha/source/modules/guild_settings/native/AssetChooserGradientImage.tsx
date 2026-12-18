// Module ID: 20810
// Function ID: 20811
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20811, 20812, 6051, 7052, 2]
// Exports: AssetChooserGradientImage

// Module 20810 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef20811 from "module_20811" /* 20811 */;
import _modDef20812 from "module_20812" /* 20812 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20811 };
obj[1] = obj2;
obj[2] = { uri: _modDef20811 };
({ uri: _modDef20811 });
obj[3] = { uri: _modDef20812 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20812 });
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
