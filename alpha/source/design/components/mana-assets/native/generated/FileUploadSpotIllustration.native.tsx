// Module ID: 20350
// Function ID: 20351
// Name: FileUploadSpotIllustration
// Dependencies: [19, 21, 20351, 20352, 20353, 7123, 6122, 2]

// Module 20350 (FileUploadSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef20351 from "module_20351" /* 20351 */;
import _modDef20352 from "module_20352" /* 20352 */;
import _modDef20353 from "module_20353" /* 20353 */;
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
let obj2 = { uri: _modDef20351 };
obj[1] = obj2;
let obj3 = { uri: _modDef20352 };
obj[2] = obj3;
obj[3] = { uri: _modDef20353 };
FileUploadSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef20353 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FileUploadSpotIllustration.native.tsx");

export { FileUploadSpotIllustration };
