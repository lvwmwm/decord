// Module ID: 11048
// Function ID: 11049
// Name: useShowNitroUpsellCallback
// Dependencies: [19, 1658, 2]
// Exports: default

// Module 11048 (useShowNitroUpsellCallback)
import _mod1658 from "module_1658" /* 1658 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/premium/roadblocks/native/hooks/useShowNitroUpsellCallback.tsx");

export default function useShowNitroUpsellCallback() {
  const obj = _mod1658;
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
