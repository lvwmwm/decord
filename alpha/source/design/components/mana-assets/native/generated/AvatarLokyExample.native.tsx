// Module ID: 21247
// Function ID: 21248
// Name: AvatarLokyExample
// Dependencies: [19, 21, 21248, 21249, 21250, 7122, 6121, 2]

// Module 21247 (AvatarLokyExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21248 from "module_21248" /* 21248 */;
import _modDef21249 from "module_21249" /* 21249 */;
import _modDef21250 from "module_21250" /* 21250 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class AvatarLokyExample {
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
let obj2 = { uri: _modDef21248 };
obj[1] = obj2;
let obj3 = { uri: _modDef21249 };
obj[2] = obj3;
obj[3] = { uri: _modDef21250 };
AvatarLokyExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21250 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarLokyExample.native.tsx");

export { AvatarLokyExample };
