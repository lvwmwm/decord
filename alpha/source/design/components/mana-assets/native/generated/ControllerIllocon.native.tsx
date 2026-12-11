// Module ID: 13716
// Function ID: 13717
// Name: ControllerIllocon
// Dependencies: [19, 21, 13717, 13718, 13719, 6951, 5955, 2]
// Exports: ControllerIllocon

// Module 13716 (ControllerIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef13717 from "module_13717" /* 13717 */;
import _modDef13718 from "module_13718" /* 13718 */;
import _modDef13719 from "module_13719" /* 13719 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13717 };
obj[1] = obj2;
obj[2] = { uri: _modDef13718 };
({ uri: _modDef13718 });
obj[3] = { uri: _modDef13719 };
({ uri: _modDef13719 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ControllerIllocon.native.tsx");

export function ControllerIllocon(size) {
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
  obj2 = num(6951);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
