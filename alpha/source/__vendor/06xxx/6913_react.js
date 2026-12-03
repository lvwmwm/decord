// Module ID: 6913
// Function ID: 6914
// Name: react
// Dependencies: [19, 6909]
// Exports: useBottomSheetModalInternal

// Module 6913 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6909 */;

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
