// Module ID: 11222
// Function ID: 11223
// Name: useShowNitroUpsellCallback
// Dependencies: [19, 1660, 2]
// Exports: default

// Module 11222 (useShowNitroUpsellCallback)
import _mod1660 from "module_1660" /* 1660 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/premium/roadblocks/native/hooks/useShowNitroUpsellCallback.tsx");

export default function useShowNitroUpsellCallback() {
  const obj = _mod1660;
  const sharedValue = obj.useSharedValue(false);
  const items = [sharedValue];
  const obj2 = {
    shouldShowUpsell: sharedValue,
    onShowNitroUpsell: react.useCallback((arg0) => {
      const result = sharedValue.set(arg0);
    }, items)
  };
  return obj2;
};
