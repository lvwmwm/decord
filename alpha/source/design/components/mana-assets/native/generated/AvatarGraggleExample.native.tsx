// Module ID: 21334
// Function ID: 21335
// Name: AvatarGraggleExample
// Dependencies: [19, 21, 21335, 21336, 21337, 7123, 6122, 2]

// Module 21334 (AvatarGraggleExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef21335 from "module_21335" /* 21335 */;
import _modDef21336 from "module_21336" /* 21336 */;
import _modDef21337 from "module_21337" /* 21337 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class AvatarGraggleExample {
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
      size = { width, height, scale: num, intrinsicWidth: 100, intrinsicHeight: 100 };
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
let obj2 = { uri: _modDef21335 };
obj[1] = obj2;
let obj3 = { uri: _modDef21336 };
obj[2] = obj3;
obj[3] = { uri: _modDef21337 };
AvatarGraggleExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21337 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarGraggleExample.native.tsx");

export { AvatarGraggleExample };
