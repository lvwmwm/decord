// Module ID: 13003
// Function ID: 13004
// Name: useWindowDimensionsSharedValue
// Dependencies: [1659, 1500, 13004, 11675, 2]
// Exports: default, getWindowDimensionsWorklet

// Module 13003 (useWindowDimensionsSharedValue)
import updateSharedValueIfChangedDefault from "updateSharedValueIfChanged" /* 11675 */;
import subscribeToWindowDimensionsDefault from "subscribeToWindowDimensions" /* 13004 */;
import module_1659_mod from "module_1659" /* 1659 */;
import useWindowDimensions_mod from "useWindowDimensions" /* 1500 */;
import size from "module_2" /* 2 */;

let tmp10;
let tmp11;
let tmp9;
let module_1659 = module_1659_mod;
const makeMutable = module_1659.makeMutable;
const obj = {};
let useWindowDimensions = useWindowDimensions_mod;
const merged = Object.assign(useWindowDimensions.getWindowDimensions());
const mutable = makeMutable(obj);
module_1659 = module_1659_mod;
const makeMutable2 = module_1659.makeMutable;
const obj2 = {};
useWindowDimensions = useWindowDimensions_mod;
const merged1 = Object.assign(useWindowDimensions.getWindowDimensions({ ignoreKeyboard: true }));
const mutable2 = makeMutable2(obj2);
subscribeToWindowDimensionsDefault((arg0, arg1) => {
  updateSharedValueIfChangedDefault(mutable, arg0);
  updateSharedValueIfChangedDefault(mutable2, arg1);
});
const items = [{ code: "(function getWindowDimensionsWorklet_useWindowDimensionsSharedValueNativeTsx1(params=undefined){let[windowDimensionsSharedValueIgnoringKeyboard,windowDimensionsSharedValue]=this.__closure;return(params===null||params===void 0?void 0:params.ignoreKeyboard)===true?windowDimensionsSharedValueIgnoringKeyboard.get():windowDimensionsSharedValue.get();})" }, mutable2, mutable];
let c0;
let c1;
[tmp9, tmp10, tmp11] = items;
function getWindowDimensionsWorklet() {
  let value;
  let ignoreKeyboard;
  if (arg0 != null) {
    ignoreKeyboard = tmp.ignoreKeyboard;
  }
  if (true === ignoreKeyboard) {
    value = _undefined.get();
  } else {
    value = _undefined2.get();
  }
  return value;
}
const items1 = [tmp10, tmp11];
getWindowDimensionsWorklet.__closure = items1;
getWindowDimensionsWorklet.__workletHash = 2245429898348;
getWindowDimensionsWorklet.__initData = tmp9;
const result = size.fileFinishedImporting("modules/screen/useWindowDimensionsSharedValue.native.tsx");

export default function useWindowDimensionsSharedValue() {
  let ignoreKeyboard;
  if (arg0 != null) {
    ignoreKeyboard = tmp.ignoreKeyboard;
  }
  return true === ignoreKeyboard ? mutable2 : mutable;
};
export { getWindowDimensionsWorklet };
