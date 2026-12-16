// Module ID: 6956
// Function ID: 6957
// Name: react
// Dependencies: [19, 6952]
// Exports: useBottomSheetModalInternal

// Module 6956 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6952 */;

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
