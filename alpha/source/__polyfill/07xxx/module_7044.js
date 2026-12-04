// Module ID: 7044
// Function ID: 7045
// Dependencies: [19, 7027, 7039]
// Exports: useViewRefHandler

// Module 7044
import react from "react" /* 19 */;
import react_nativeDefault from "react-native" /* 7027 */;
import assignRef from "assignRef" /* 7039 */;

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
