// Module ID: 20967
// Function ID: 20968
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20968, 20969, 6122, 7123, 2]
// Exports: AssetChooserGradientImage

// Module 20967 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef20968 from "module_20968" /* 20968 */;
import _modDef20969 from "module_20969" /* 20969 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20968 };
obj[1] = obj2;
obj[2] = { uri: _modDef20968 };
({ uri: _modDef20968 });
obj[3] = { uri: _modDef20969 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20969 });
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
