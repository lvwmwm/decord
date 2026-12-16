// Module ID: 18162
// Function ID: 18163
// Name: useShopOrientationLock
// Dependencies: [19, 14709, 2]
// Exports: useShopOrientationLock

// Module 18162 (useShopOrientationLock)
import applyOrientationLock from "applyOrientationLock" /* 14709 */;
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
