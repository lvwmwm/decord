// Module ID: 7174
// Function ID: 7175
// Name: react
// Dependencies: [19, 7170]
// Exports: useBottomSheetModalInternal

// Module 7174 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7170 */;

const useContext = react.useContext;

export function useBottomSheetModalInternal(arg0) {
  const tmp = useContext(BottomSheetContext.BottomSheetModalInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'BottomSheetModalInternalContext' cannot be null!";
    }
  }
  return tmp;
}
