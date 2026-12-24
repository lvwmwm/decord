// Module ID: 18490
// Function ID: 18491
// Name: useShopOrientationLock
// Dependencies: [19, 15011, 2]
// Exports: useShopOrientationLock

// Module 18490 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 15011 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/native/useShopOrientationLock.tsx");

export function useShopOrientationLock() {
  const effect = react.useEffect(() => {
    const obj = applyOrientationLock;
    obj.applyOrientationLock("PORTRAIT", true);
    return applyOrientationLock.restoreDefaultOrientationLock;
  }, []);
}
