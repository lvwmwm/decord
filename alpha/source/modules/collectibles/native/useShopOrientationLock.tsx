// Module ID: 18159
// Function ID: 18160
// Name: useShopOrientationLock
// Dependencies: [19, 14707, 2]
// Exports: useShopOrientationLock

// Module 18159 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 14707 */;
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
