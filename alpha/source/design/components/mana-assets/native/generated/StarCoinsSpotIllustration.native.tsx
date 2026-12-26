// Module ID: 21279
// Function ID: 21280
// Name: StarCoinsSpotIllustration
// Dependencies: [19, 21, 21280, 21281, 21282, 7122, 6121, 2]

// Module 21279 (StarCoinsSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21280 from "module_21280" /* 21280 */;
import _modDef21281 from "module_21281" /* 21281 */;
import _modDef21282 from "module_21282" /* 21282 */;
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
let obj2 = { uri: _modDef21280 };
obj[1] = obj2;
let obj3 = { uri: _modDef21281 };
obj[2] = obj3;
obj[3] = { uri: _modDef21282 };
StarCoinsSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef21282 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/StarCoinsSpotIllustration.native.tsx");

export { StarCoinsSpotIllustration };
