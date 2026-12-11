// Module ID: 7010
// Function ID: 7011
// Name: react
// Dependencies: [19, 7006]
// Exports: useBottomSheetModalInternal

// Module 7010 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7006 */;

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
