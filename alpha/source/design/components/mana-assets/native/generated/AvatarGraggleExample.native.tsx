// Module ID: 21127
// Function ID: 21128
// Name: AvatarGraggleExample
// Dependencies: [19, 21, 21128, 21129, 21130, 7024, 6023, 2]

// Module 21127 (AvatarGraggleExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef21128 from "module_21128" /* 21128 */;
import _modDef21129 from "module_21129" /* 21129 */;
import _modDef21130 from "module_21130" /* 21130 */;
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
let obj2 = { uri: _modDef21128 };
obj[1] = obj2;
let obj3 = { uri: _modDef21129 };
obj[2] = obj3;
obj[3] = { uri: _modDef21130 };
AvatarGraggleExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21130 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarGraggleExample.native.tsx");

export { AvatarGraggleExample };
