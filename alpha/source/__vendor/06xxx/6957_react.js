// Module ID: 6957
// Function ID: 6958
// Name: react
// Dependencies: [19, 6953]
// Exports: useBottomSheetModalInternal

// Module 6957 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6953 */;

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
