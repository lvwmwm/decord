// Module ID: 20941
// Function ID: 20942
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20942, 20943, 6122, 7123, 2]
// Exports: AssetChooserGradientImage

// Module 20941 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef20942 from "module_20942" /* 20942 */;
import _modDef20943 from "module_20943" /* 20943 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20942 };
obj[1] = obj2;
obj[2] = { uri: _modDef20942 };
({ uri: _modDef20942 });
obj[3] = { uri: _modDef20943 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20943 });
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
