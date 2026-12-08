// Module ID: 7023
// Function ID: 7024
// Dependencies: [19, 7006, 7018]
// Exports: useViewRefHandler

// Module 7023
import react from "react" /* 19 */;
import react_nativeDefault from "react-native" /* 7006 */;
import assignRef from "assignRef" /* 7018 */;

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
