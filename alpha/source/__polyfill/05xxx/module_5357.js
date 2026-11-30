// Module ID: 5357
// Function ID: 5358
// Dependencies: [19, 5340, 5352]
// Exports: useViewRefHandler

// Module 5357
import react from "react" /* 19 */;
import react_nativeDefault from "react-native" /* 5340 */;
import assignRef from "assignRef" /* 5352 */;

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
