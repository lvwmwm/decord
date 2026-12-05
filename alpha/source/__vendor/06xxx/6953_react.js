// Module ID: 6953
// Function ID: 6954
// Name: react
// Dependencies: [19, 6949]
// Exports: useBottomSheetModalInternal

// Module 6953 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6949 */;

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
