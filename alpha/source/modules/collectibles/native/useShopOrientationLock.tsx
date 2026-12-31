// Module ID: 18601
// Function ID: 18602
// Name: useShopOrientationLock
// Dependencies: [19, 15185, 2]
// Exports: useShopOrientationLock

// Module 18601 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 15185 */;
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
