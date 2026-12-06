// Module ID: 19142
// Function ID: 19143
// Name: CaterpillarIllocon
// Dependencies: [19, 21, 19143, 19144, 19145, 6899, 5903, 2]
// Exports: CaterpillarIllocon

// Module 19142 (CaterpillarIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef19143 from "module_19143" /* 19143 */;
import _modDef19144 from "module_19144" /* 19144 */;
import _modDef19145 from "module_19145" /* 19145 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19143 };
obj[1] = obj2;
obj[2] = { uri: _modDef19144 };
({ uri: _modDef19144 });
obj[3] = { uri: _modDef19145 };
({ uri: _modDef19145 });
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
  obj2 = num(6899);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
