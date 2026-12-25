// Module ID: 16349
// Function ID: 16350
// Name: GameDiversityTier8LargeBadge
// Dependencies: [19, 21, 16350, 16351, 16352, 7122, 6121, 2]

// Module 16349 (GameDiversityTier8LargeBadge)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef16350 from "module_16350" /* 16350 */;
import _modDef16351 from "module_16351" /* 16351 */;
import _modDef16352 from "module_16352" /* 16352 */;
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
let obj2 = { uri: _modDef16350 };
obj[1] = obj2;
let obj3 = { uri: _modDef16351 };
obj[2] = obj3;
obj[3] = { uri: _modDef16352 };
GameDiversityTier8LargeBadge.asset = { kind: "illustration", width: 156, height: 100 };
({ uri: _modDef16352 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GameDiversityTier8LargeBadge.native.tsx");

export { GameDiversityTier8LargeBadge };
