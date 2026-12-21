// Module ID: 16212
// Function ID: 16213
// Name: GameDiversityTier8LargeBadge
// Dependencies: [19, 21, 16213, 16214, 16215, 7024, 6023, 2]

// Module 16212 (GameDiversityTier8LargeBadge)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef16213 from "module_16213" /* 16213 */;
import _modDef16214 from "module_16214" /* 16214 */;
import _modDef16215 from "module_16215" /* 16215 */;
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
let obj2 = { uri: _modDef16213 };
obj[1] = obj2;
let obj3 = { uri: _modDef16214 };
obj[2] = obj3;
obj[3] = { uri: _modDef16215 };
GameDiversityTier8LargeBadge.asset = { kind: "illustration", width: 156, height: 100 };
({ uri: _modDef16215 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GameDiversityTier8LargeBadge.native.tsx");

export { GameDiversityTier8LargeBadge };
