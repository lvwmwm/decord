// Module ID: 6979
// Function ID: 6980
// Dependencies: [19, 6962, 6974]
// Exports: useViewRefHandler

// Module 6979
import react from "react" /* 19 */;
import react_nativeDefault from "react-native" /* 6962 */;
import assignRef from "assignRef" /* 6974 */;

const useCallback = react.useCallback;

export function useViewRefHandler(current, detectorUpdater) {
  const items = [current, detectorUpdater];
  return useCallback((viewRef) => {
    if (null !== viewRef) {
      current.viewRef = viewRef;
      if (-1 === current.previousViewTag) {
        const tmp4 = react_nativeDefault;
        const obj = assignRef;
        current.previousViewTag = tmp4(obj.resolveHostInstance(current.viewRef));
      }
      if (!current.firstRender) {
        detectorUpdater(true);
      }
    }
  }, items);
}
