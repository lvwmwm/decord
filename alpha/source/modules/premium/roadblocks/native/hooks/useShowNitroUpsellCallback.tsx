// Module ID: 10892
// Function ID: 10893
// Name: useShowNitroUpsellCallback
// Dependencies: [19, 1657, 2]
// Exports: default

// Module 10892 (useShowNitroUpsellCallback)
import _mod1657 from "module_1657" /* 1657 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/premium/roadblocks/native/hooks/useShowNitroUpsellCallback.tsx");

export default function useShowNitroUpsellCallback() {
  const obj = _mod1657;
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
