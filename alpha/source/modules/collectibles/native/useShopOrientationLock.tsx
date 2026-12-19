// Module ID: 18367
// Function ID: 18368
// Name: useShopOrientationLock
// Dependencies: [19, 14848, 2]
// Exports: useShopOrientationLock

// Module 18367 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 14848 */;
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
