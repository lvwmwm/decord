// Module ID: 17170
// Function ID: 17171
// Name: SecurityKeySpotIllustration
// Dependencies: [19, 21, 17171, 17172, 17173, 7024, 6023, 2]

// Module 17170 (SecurityKeySpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef17171 from "module_17171" /* 17171 */;
import _modDef17172 from "module_17172" /* 17172 */;
import _modDef17173 from "module_17173" /* 17173 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class SecurityKeySpotIllustration {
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
let obj2 = { uri: _modDef17171 };
obj[1] = obj2;
let obj3 = { uri: _modDef17172 };
obj[2] = obj3;
obj[3] = { uri: _modDef17173 };
SecurityKeySpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef17173 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SecurityKeySpotIllustration.native.tsx");

export { SecurityKeySpotIllustration };
