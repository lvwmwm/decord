// Module ID: 20735
// Function ID: 20736
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20736, 20737, 6027, 7027, 2]
// Exports: AssetChooserGradientImage

// Module 20735 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef20736 from "module_20736" /* 20736 */;
import _modDef20737 from "module_20737" /* 20737 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20736 };
obj[1] = obj2;
obj[2] = { uri: _modDef20736 };
({ uri: _modDef20736 });
obj[3] = { uri: _modDef20737 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20737 });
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
