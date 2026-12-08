// Module ID: 13649
// Function ID: 13650
// Name: PencilIllocon
// Dependencies: [19, 21, 13650, 13519, 13651, 6903, 5907, 2]
// Exports: PencilIllocon

// Module 13649 (PencilIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5907 */;
import react_native from "react-native" /* 6903 */;
import _modDef13519 from "module_13519" /* 13519 */;
import _modDef13650 from "module_13650" /* 13650 */;
import _modDef13651 from "module_13651" /* 13651 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13650 };
obj[1] = obj2;
obj[2] = { uri: _modDef13519 };
({ uri: _modDef13519 });
obj[3] = { uri: _modDef13651 };
({ uri: _modDef13651 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PencilIllocon.native.tsx");

export function PencilIllocon(size) {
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
  obj2 = num(6903);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
