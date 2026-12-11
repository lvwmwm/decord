// Module ID: 13762
// Function ID: 13763
// Name: WorldIllocon
// Dependencies: [19, 21, 13763, 13764, 13765, 6956, 5958, 2]
// Exports: WorldIllocon

// Module 13762 (WorldIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _modDef13763 from "module_13763" /* 13763 */;
import _modDef13764 from "module_13764" /* 13764 */;
import _modDef13765 from "module_13765" /* 13765 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13763 };
obj[1] = obj2;
obj[2] = { uri: _modDef13764 };
({ uri: _modDef13764 });
obj[3] = { uri: _modDef13765 };
({ uri: _modDef13765 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WorldIllocon.native.tsx");

export function WorldIllocon(size) {
  let accessibilityLabel;
  let accessible;
  let obj2;
  let resizeMode;
  let num = size.size;
  ({ accessible, accessibilityLabel, resizeMode } = size);
  if (num === undefined) {
    num = 64;
  }
  const items = [num];
  const memo = react.useMemo(() => {
    size = { width: num, height: num, intrinsicWidth: 64, intrinsicHeight: 64 };
    obj = react_native;
    return obj.getAssetSizeStyle(size);
  }, items);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode };
  FastImageDefault;
  obj2 = num(6956);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
