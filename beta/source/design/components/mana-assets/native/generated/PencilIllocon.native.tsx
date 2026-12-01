// Module ID: 13716
// Function ID: 13717
// Name: PencilIllocon
// Dependencies: [19, 21, 13717, 13592, 13718, 7262, 5731, 2]
// Exports: PencilIllocon

// Module 13716 (PencilIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5731 */;
import react_native from "react-native" /* 7262 */;
import _modDef13592 from "module_13592" /* 13592 */;
import _modDef13717 from "module_13717" /* 13717 */;
import _modDef13718 from "module_13718" /* 13718 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13717 };
obj[1] = obj2;
obj[2] = { uri: _modDef13592 };
({ uri: _modDef13592 });
obj[3] = { uri: _modDef13718 };
({ uri: _modDef13718 });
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
  obj2 = num(7262);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
