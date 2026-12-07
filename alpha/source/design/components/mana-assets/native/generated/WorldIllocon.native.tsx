// Module ID: 13671
// Function ID: 13672
// Name: WorldIllocon
// Dependencies: [19, 21, 13672, 13673, 13674, 6900, 5904, 2]
// Exports: WorldIllocon

// Module 13671 (WorldIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef13672 from "module_13672" /* 13672 */;
import _modDef13673 from "module_13673" /* 13673 */;
import _modDef13674 from "module_13674" /* 13674 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13672 };
obj[1] = obj2;
obj[2] = { uri: _modDef13673 };
({ uri: _modDef13673 });
obj[3] = { uri: _modDef13674 };
({ uri: _modDef13674 });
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
  obj2 = num(6900);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
