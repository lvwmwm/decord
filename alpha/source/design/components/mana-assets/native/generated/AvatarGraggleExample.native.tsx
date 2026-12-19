// Module ID: 21119
// Function ID: 21120
// Name: AvatarGraggleExample
// Dependencies: [19, 21, 21120, 21121, 21122, 7024, 6023, 2]

// Module 21119 (AvatarGraggleExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef21120 from "module_21120" /* 21120 */;
import _modDef21121 from "module_21121" /* 21121 */;
import _modDef21122 from "module_21122" /* 21122 */;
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
let obj2 = { uri: _modDef21120 };
obj[1] = obj2;
let obj3 = { uri: _modDef21121 };
obj[2] = obj3;
obj[3] = { uri: _modDef21122 };
AvatarGraggleExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21122 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarGraggleExample.native.tsx");

export { AvatarGraggleExample };
