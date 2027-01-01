// Module ID: 20392
// Function ID: 20393
// Name: FileUploadSpotIllustration
// Dependencies: [19, 21, 20393, 20394, 20395, 7123, 6122, 2]

// Module 20392 (FileUploadSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef20393 from "module_20393" /* 20393 */;
import _modDef20394 from "module_20394" /* 20394 */;
import _modDef20395 from "module_20395" /* 20395 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class FileUploadSpotIllustration {
  constructor(width) {
    let accessibilityLabel;
    let accessible;
    let obj2;
    let obj3;
    let resizeMode;
    width = width.width;
    const height = width.height;
    let num = width.scale;
    ({ accessible, accessibilityLabel, resizeMode } = width);
    if (num === undefined) {
      num = 1;
    }
    const items = [width, height, num];
    const memo = react.useMemo(() => {
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
      obj = react_native;
      return obj.getAssetSizeStyle(size);
    }, items);
    obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode: obj3.getAssetResizeMode(resizeMode) };
    height(num[6]);
    obj2 = width(num[5]);
    obj3 = width(num[5]);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={obj3.getAssetResizeMode(resizeMode)} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20393 };
obj[1] = obj2;
let obj3 = { uri: _modDef20394 };
obj[2] = obj3;
obj[3] = { uri: _modDef20395 };
FileUploadSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef20395 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FileUploadSpotIllustration.native.tsx");

export { FileUploadSpotIllustration };
