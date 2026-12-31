// Module ID: 20974
// Function ID: 20975
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20975, 20976, 6122, 7123, 2]
// Exports: AssetChooserGradientImage

// Module 20974 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef20975 from "module_20975" /* 20975 */;
import _modDef20976 from "module_20976" /* 20976 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20975 };
obj[1] = obj2;
obj[2] = { uri: _modDef20975 };
({ uri: _modDef20975 });
obj[3] = { uri: _modDef20976 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20976 });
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
