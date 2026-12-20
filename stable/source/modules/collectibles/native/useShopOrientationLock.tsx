// Module ID: 18070
// Function ID: 18071
// Name: useShopOrientationLock
// Dependencies: [19, 14622, 2]
// Exports: useShopOrientationLock

// Module 18070 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 14622 */;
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
