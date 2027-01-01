// Module ID: 20980
// Function ID: 20981
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20981, 20982, 6122, 7123, 2]
// Exports: AssetChooserGradientImage

// Module 20980 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef20981 from "module_20981" /* 20981 */;
import _modDef20982 from "module_20982" /* 20982 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20981 };
obj[1] = obj2;
obj[2] = { uri: _modDef20981 };
({ uri: _modDef20981 });
obj[3] = { uri: _modDef20982 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20982 });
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
