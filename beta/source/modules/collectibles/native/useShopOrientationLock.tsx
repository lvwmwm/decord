// Module ID: 17499
// Function ID: 17500
// Name: useShopOrientationLock
// Dependencies: [19, 13857, 2]
// Exports: useShopOrientationLock

// Module 17499 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 13857 */;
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
