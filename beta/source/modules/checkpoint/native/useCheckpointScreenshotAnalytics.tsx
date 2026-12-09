// Module ID: 12562
// Function ID: 12563
// Name: useCheckpointScreenshotAnalytics
// Dependencies: [19, 17, 12526, 2]
// Exports: default

// Module 12562 (useCheckpointScreenshotAnalytics)
import Tracking from "Tracking" /* 12526 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ NativeEventEmitter: c3, NativeModules: closure_4 } = react_native);
const result = size.fileFinishedImporting("modules/checkpoint/native/useCheckpointScreenshotAnalytics.tsx");

export default function useCheckpointScreenshotAnalytics() {
  let ScreenshotHelper;
  const effect = react.useEffect(() => {
    const obj = new closure_1_3(ScreenshotHelper.ScreenshotHelper);
    let closure_0 = obj.addListener("screenshotTaken", Tracking.trackCheckpoint2026ScreenshotTaken);
    return () => closure_0.remove();
  }, []);
};
