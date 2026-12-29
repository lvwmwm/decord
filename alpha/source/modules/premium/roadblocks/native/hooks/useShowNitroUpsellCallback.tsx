// Module ID: 11580
// Function ID: 11581
// Name: useShowNitroUpsellCallback
// Dependencies: [19, 1662, 2]
// Exports: default

// Module 11580 (useShowNitroUpsellCallback)
import _mod1662 from "module_1662" /* 1662 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/premium/roadblocks/native/hooks/useShowNitroUpsellCallback.tsx");

export default function useShowNitroUpsellCallback() {
  const obj = _mod1662;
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
