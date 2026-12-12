// Module ID: 7011
// Function ID: 7012
// Name: react
// Dependencies: [19, 7007]
// Exports: useBottomSheetModalInternal

// Module 7011 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7007 */;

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
