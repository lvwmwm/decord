// Module ID: 17919
// Function ID: 17920
// Name: useShopOrientationLock
// Dependencies: [19, 14504, 2]
// Exports: useShopOrientationLock

// Module 17919 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 14504 */;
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
