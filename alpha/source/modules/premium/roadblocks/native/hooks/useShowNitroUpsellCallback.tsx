// Module ID: 11418
// Function ID: 11419
// Name: useShowNitroUpsellCallback
// Dependencies: [19, 1661, 2]
// Exports: default

// Module 11418 (useShowNitroUpsellCallback)
import _mod1661 from "module_1661" /* 1661 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/premium/roadblocks/native/hooks/useShowNitroUpsellCallback.tsx");

export default function useShowNitroUpsellCallback() {
  const obj = _mod1661;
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
