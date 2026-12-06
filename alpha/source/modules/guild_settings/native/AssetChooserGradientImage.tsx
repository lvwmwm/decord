// Module ID: 20335
// Function ID: 20336
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20336, 20337, 5903, 6899, 2]
// Exports: AssetChooserGradientImage

// Module 20335 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef20336 from "module_20336" /* 20336 */;
import _modDef20337 from "module_20337" /* 20337 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20336 };
obj[1] = obj2;
obj[2] = { uri: _modDef20336 };
({ uri: _modDef20336 });
obj[3] = { uri: _modDef20337 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20337 });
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
