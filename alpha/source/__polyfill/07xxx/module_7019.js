// Module ID: 7019
// Function ID: 7020
// Dependencies: [19, 7002, 7014]
// Exports: useViewRefHandler

// Module 7019
import react from "react" /* 19 */;
import react_nativeDefault from "react-native" /* 7002 */;
import assignRef from "assignRef" /* 7014 */;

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
