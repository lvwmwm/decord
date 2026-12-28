// Module ID: 18513
// Function ID: 18514
// Name: useShopOrientationLock
// Dependencies: [19, 15029, 2]
// Exports: useShopOrientationLock

// Module 18513 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 15029 */;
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
