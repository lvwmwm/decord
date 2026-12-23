// Module ID: 21243
// Function ID: 21244
// Name: AvatarRoseExample
// Dependencies: [19, 21, 21244, 21245, 21246, 7122, 6121, 2]

// Module 21243 (AvatarRoseExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21244 from "module_21244" /* 21244 */;
import _modDef21245 from "module_21245" /* 21245 */;
import _modDef21246 from "module_21246" /* 21246 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class AvatarRoseExample {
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
let obj2 = { uri: _modDef21244 };
obj[1] = obj2;
let obj3 = { uri: _modDef21245 };
obj[2] = obj3;
obj[3] = { uri: _modDef21246 };
AvatarRoseExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21246 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarRoseExample.native.tsx");

export { AvatarRoseExample };
