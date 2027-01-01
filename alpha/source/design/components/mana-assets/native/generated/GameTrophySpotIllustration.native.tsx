// Module ID: 17812
// Function ID: 17813
// Name: GameTrophySpotIllustration
// Dependencies: [19, 21, 17813, 17814, 17815, 7123, 6122, 2]

// Module 17812 (GameTrophySpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef17813 from "module_17813" /* 17813 */;
import _modDef17814 from "module_17814" /* 17814 */;
import _modDef17815 from "module_17815" /* 17815 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class GameTrophySpotIllustration {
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
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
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
let obj2 = { uri: _modDef17813 };
obj[1] = obj2;
let obj3 = { uri: _modDef17814 };
obj[2] = obj3;
obj[3] = { uri: _modDef17815 };
GameTrophySpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef17815 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GameTrophySpotIllustration.native.tsx");

export { GameTrophySpotIllustration };
