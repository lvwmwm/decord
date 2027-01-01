// Module ID: 21330
// Function ID: 21331
// Name: AvatarLokyExample
// Dependencies: [19, 21, 21331, 21332, 21333, 7123, 6122, 2]

// Module 21330 (AvatarLokyExample)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef21331 from "module_21331" /* 21331 */;
import _modDef21332 from "module_21332" /* 21332 */;
import _modDef21333 from "module_21333" /* 21333 */;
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
let obj2 = { uri: _modDef21331 };
obj[1] = obj2;
let obj3 = { uri: _modDef21332 };
obj[2] = obj3;
obj[3] = { uri: _modDef21333 };
AvatarLokyExample.asset = { kind: "illustration", width: 100, height: 100 };
({ uri: _modDef21333 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/AvatarLokyExample.native.tsx");

export { AvatarLokyExample };
