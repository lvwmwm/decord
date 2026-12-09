// Module ID: 6971
// Function ID: 6972
// Name: react
// Dependencies: [19, 6967]
// Exports: useBottomSheetModalInternal

// Module 6971 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6967 */;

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
