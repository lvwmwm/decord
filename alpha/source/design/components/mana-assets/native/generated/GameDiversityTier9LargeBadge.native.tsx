// Module ID: 16199
// Function ID: 16200
// Name: GameDiversityTier9LargeBadge
// Dependencies: [19, 21, 16200, 16201, 16202, 7024, 6023, 2]

// Module 16199 (GameDiversityTier9LargeBadge)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef16200 from "module_16200" /* 16200 */;
import _modDef16201 from "module_16201" /* 16201 */;
import _modDef16202 from "module_16202" /* 16202 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GameDiversityTier9LargeBadge {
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
let obj2 = { uri: _modDef16200 };
obj[1] = obj2;
let obj3 = { uri: _modDef16201 };
obj[2] = obj3;
obj[3] = { uri: _modDef16202 };
GameDiversityTier9LargeBadge.asset = { kind: "illustration", width: 156, height: 100 };
({ uri: _modDef16202 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GameDiversityTier9LargeBadge.native.tsx");

export { GameDiversityTier9LargeBadge };
