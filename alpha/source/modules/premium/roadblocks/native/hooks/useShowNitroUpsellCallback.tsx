// Module ID: 11075
// Function ID: 11076
// Name: useShowNitroUpsellCallback
// Dependencies: [19, 1659, 2]
// Exports: default

// Module 11075 (useShowNitroUpsellCallback)
import _mod1659 from "module_1659" /* 1659 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/premium/roadblocks/native/hooks/useShowNitroUpsellCallback.tsx");

export default function useShowNitroUpsellCallback() {
  const obj = _mod1659;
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
