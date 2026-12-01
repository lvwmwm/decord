// Module ID: 18788
// Function ID: 18789
// Name: BotIllocon
// Dependencies: [19, 21, 18789, 18790, 18791, 7262, 5731, 2]
// Exports: BotIllocon

// Module 18788 (BotIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5731 */;
import react_native from "react-native" /* 7262 */;
import _modDef18789 from "module_18789" /* 18789 */;
import _modDef18790 from "module_18790" /* 18790 */;
import _modDef18791 from "module_18791" /* 18791 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef18789 };
obj[1] = obj2;
obj[2] = { uri: _modDef18790 };
({ uri: _modDef18790 });
obj[3] = { uri: _modDef18791 };
({ uri: _modDef18791 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BotIllocon.native.tsx");

export function BotIllocon(size) {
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
