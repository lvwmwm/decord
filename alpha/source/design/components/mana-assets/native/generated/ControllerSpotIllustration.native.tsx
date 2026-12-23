// Module ID: 17521
// Function ID: 17522
// Name: ControllerSpotIllustration
// Dependencies: [19, 21, 17522, 17523, 17524, 7122, 6121, 2]

// Module 17521 (ControllerSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef17522 from "module_17522" /* 17522 */;
import _modDef17523 from "module_17523" /* 17523 */;
import _modDef17524 from "module_17524" /* 17524 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ControllerSpotIllustration {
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
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 162 };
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
let obj2 = { uri: _modDef17522 };
obj[1] = obj2;
let obj3 = { uri: _modDef17523 };
obj[2] = obj3;
obj[3] = { uri: _modDef17524 };
ControllerSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef17524 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ControllerSpotIllustration.native.tsx");

export { ControllerSpotIllustration };
