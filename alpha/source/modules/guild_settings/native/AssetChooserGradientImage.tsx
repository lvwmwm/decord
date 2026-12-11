// Module ID: 20505
// Function ID: 20506
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20506, 20507, 5955, 6951, 2]
// Exports: AssetChooserGradientImage

// Module 20505 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef20506 from "module_20506" /* 20506 */;
import _modDef20507 from "module_20507" /* 20507 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20506 };
obj[1] = obj2;
obj[2] = { uri: _modDef20506 };
({ uri: _modDef20506 });
obj[3] = { uri: _modDef20507 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20507 });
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
