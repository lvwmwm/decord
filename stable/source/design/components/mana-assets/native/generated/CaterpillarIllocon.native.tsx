// Module ID: 18824
// Function ID: 18825
// Name: CaterpillarIllocon
// Dependencies: [19, 21, 18825, 18826, 18827, 7319, 5788, 2]
// Exports: CaterpillarIllocon

// Module 18824 (CaterpillarIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5788 */;
import react_native from "react-native" /* 7319 */;
import _modDef18825 from "module_18825" /* 18825 */;
import _modDef18826 from "module_18826" /* 18826 */;
import _modDef18827 from "module_18827" /* 18827 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef18825 };
obj[1] = obj2;
obj[2] = { uri: _modDef18826 };
({ uri: _modDef18826 });
obj[3] = { uri: _modDef18827 };
({ uri: _modDef18827 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CaterpillarIllocon.native.tsx");

export function CaterpillarIllocon(size) {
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
  obj2 = num(7319);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
