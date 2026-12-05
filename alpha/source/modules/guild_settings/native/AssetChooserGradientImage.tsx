// Module ID: 20571
// Function ID: 20572
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20572, 20573, 5930, 6926, 2]
// Exports: AssetChooserGradientImage

// Module 20571 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6926 */;
import _modDef20572 from "module_20572" /* 20572 */;
import _modDef20573 from "module_20573" /* 20573 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20572 };
obj[1] = obj2;
obj[2] = { uri: _modDef20572 };
({ uri: _modDef20572 });
obj[3] = { uri: _modDef20573 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20573 });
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
