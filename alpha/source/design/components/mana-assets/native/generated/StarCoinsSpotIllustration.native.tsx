// Module ID: 21139
// Function ID: 21140
// Name: StarCoinsSpotIllustration
// Dependencies: [19, 21, 21140, 21141, 21142, 7024, 6023, 2]

// Module 21139 (StarCoinsSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef21140 from "module_21140" /* 21140 */;
import _modDef21141 from "module_21141" /* 21141 */;
import _modDef21142 from "module_21142" /* 21142 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class StarCoinsSpotIllustration {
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
let obj2 = { uri: _modDef21140 };
obj[1] = obj2;
let obj3 = { uri: _modDef21141 };
obj[2] = obj3;
obj[3] = { uri: _modDef21142 };
StarCoinsSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef21142 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/StarCoinsSpotIllustration.native.tsx");

export { StarCoinsSpotIllustration };
