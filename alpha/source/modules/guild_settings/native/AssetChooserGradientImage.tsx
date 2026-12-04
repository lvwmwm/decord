// Module ID: 20564
// Function ID: 20565
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20565, 20566, 5930, 6924, 2]
// Exports: AssetChooserGradientImage

// Module 20564 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef20565 from "module_20565" /* 20565 */;
import _modDef20566 from "module_20566" /* 20566 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20565 };
obj[1] = obj2;
obj[2] = { uri: _modDef20565 };
({ uri: _modDef20565 });
obj[3] = { uri: _modDef20566 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20566 });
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
