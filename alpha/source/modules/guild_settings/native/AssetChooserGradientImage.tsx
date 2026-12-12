// Module ID: 20583
// Function ID: 20584
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20584, 20585, 5958, 6957, 2]
// Exports: AssetChooserGradientImage

// Module 20583 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef20584 from "module_20584" /* 20584 */;
import _modDef20585 from "module_20585" /* 20585 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20584 };
obj[1] = obj2;
obj[2] = { uri: _modDef20584 };
({ uri: _modDef20584 });
obj[3] = { uri: _modDef20585 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20585 });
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
