// Module ID: 1903
// Function ID: 1904
// Name: useAnimatedRefNative
// Dependencies: [32, 19, 1714, 1904, 1712]
// Exports: useAnimatedRef

// Module 1903 (useAnimatedRefNative)
import react from "react" /* 19 */;
import _mod1712 from "module_1712" /* 1712 */;
import _mod1714 from "module_1714" /* 1714 */;
import _slicedToArray from "_slicedToArray" /* 32 */;

const useState = react.useState;
let closure_4 = { code: "(function pnpm_useAnimatedRefNativeTs1(){let[sharedWrapper,currentWrapper]=this.__closure;sharedWrapper.value=currentWrapper;})" };

export function useAnimatedRef() {
  const first = _slicedToArray(useState(() => {
    const obj = first(dependencyMap[2]);
    return obj.createShareable(first(dependencyMap[2]).UIRuntimeId, null);
  }), 1)[0];
  const tmp2 = first;
  const tmp3 = dependencyMap;
  let obj = first(1904);
  const animatedRefBase = obj.useAnimatedRefBase((__internalInstanceHandle) => {
    let tmp2;
    let tmp3;
    let tmp4;
    const obj = _mod1712;
    const shadowNodeWrapperFromRef = obj.getShadowNodeWrapperFromRef(__internalInstanceHandle);
    const items = [closure_4, first, shadowNodeWrapperFromRef];
    let c0;
    let c1;
    [tmp2, tmp3, tmp4] = items;
    function pnpm_useAnimatedRefNativeTs1() {
      c0.value = value;
    }
    const items1 = [tmp3, tmp4];
    pnpm_useAnimatedRefNativeTs1.__closure = items1;
    pnpm_useAnimatedRefNativeTs1.__workletHash = 6854777085934;
    pnpm_useAnimatedRefNativeTs1.__initData = tmp2;
    const obj2 = _mod1714;
    obj2.scheduleOnUI(pnpm_useAnimatedRefNativeTs1);
    return shadowNodeWrapperFromRef;
  });
  const serializableMappingCache = first(1714).serializableMappingCache;
  if (!serializableMappingCache.get(animatedRefBase)) {
    const tmp2Result = tmp2(1714);
    const serializable = tmp2Result.createSerializable(first);
    const serializableMappingCache2 = tmp2(1714).serializableMappingCache;
    const result = serializableMappingCache2.set(animatedRefBase, serializable);
  }
  return animatedRefBase;
}
