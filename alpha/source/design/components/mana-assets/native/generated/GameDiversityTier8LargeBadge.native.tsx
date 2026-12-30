// Module ID: 16471
// Function ID: 16472
// Name: GameDiversityTier8LargeBadge
// Dependencies: [19, 21, 16472, 16473, 16474, 7123, 6122, 2]

// Module 16471 (GameDiversityTier8LargeBadge)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef16472 from "module_16472" /* 16472 */;
import _modDef16473 from "module_16473" /* 16473 */;
import _modDef16474 from "module_16474" /* 16474 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GameDiversityTier8LargeBadge {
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
      size = { width, height, scale: num, intrinsicWidth: 156, intrinsicHeight: 100 };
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
let obj2 = { uri: _modDef16472 };
obj[1] = obj2;
let obj3 = { uri: _modDef16473 };
obj[2] = obj3;
obj[3] = { uri: _modDef16474 };
GameDiversityTier8LargeBadge.asset = { kind: "illustration", width: 156, height: 100 };
({ uri: _modDef16474 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GameDiversityTier8LargeBadge.native.tsx");

export { GameDiversityTier8LargeBadge };
