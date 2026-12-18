// Module ID: 15799
// Function ID: 15800
// Name: useAccessibilityNativeStackFocusTracking
// Dependencies: [19, 5780, 5778, 2]
// Exports: useAccessibilityNativeStackFocusTracking

// Module 15799 (useAccessibilityNativeStackFocusTracking)
import react_nativeDefault from "react-native" /* 5778 */;
import react_nativeDefault2 from "react-native" /* 5780 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("design/components/Navigator/native/useAccessibilityNativeStackFocusTracking.tsx");

export function useAccessibilityNativeStackFocusTracking() {
  return react.useMemo(() => {
    let c0 = false;
    return {
      transitionStart(data) {
        if (data.data.closing) {
          react_nativeDefault2();
        } else {
          const tmp = c0;
          if (tmp) {
            c0 = false;
            react_nativeDefault();
          }
        }
      },
      beforeRemove() {
        c0 = true;
      }
    };
  }, []);
}
