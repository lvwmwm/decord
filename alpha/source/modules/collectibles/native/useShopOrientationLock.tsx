// Module ID: 17787
// Function ID: 17788
// Name: useShopOrientationLock
// Dependencies: [19, 14396, 2]
// Exports: useShopOrientationLock

// Module 17787 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 14396 */;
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
