// Module ID: 7037
// Function ID: 7038
// Dependencies: [19, 7020, 7032]
// Exports: useViewRefHandler

// Module 7037
import react from "react" /* 19 */;
import react_nativeDefault from "react-native" /* 7020 */;
import assignRef from "assignRef" /* 7032 */;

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
