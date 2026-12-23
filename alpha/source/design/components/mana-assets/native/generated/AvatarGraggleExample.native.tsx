// Module ID: 21251
// Function ID: 21252
// Name: AvatarGraggleExample
// Dependencies: [19, 21, 21252, 21253, 21254, 7122, 6121, 2]

// Module 21251 (AvatarGraggleExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21252 from "module_21252" /* 21252 */;
import _modDef21253 from "module_21253" /* 21253 */;
import _modDef21254 from "module_21254" /* 21254 */;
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
let obj2 = { uri: _modDef21252 };
obj[1] = obj2;
let obj3 = { uri: _modDef21253 };
obj[2] = obj3;
obj[3] = { uri: _modDef21254 };
AvatarGraggleExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21254 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarGraggleExample.native.tsx");

export { AvatarGraggleExample };
