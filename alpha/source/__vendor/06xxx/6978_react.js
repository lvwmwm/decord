// Module ID: 6978
// Function ID: 6979
// Name: react
// Dependencies: [19, 6974]
// Exports: useBottomSheetModalInternal

// Module 6978 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6974 */;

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
