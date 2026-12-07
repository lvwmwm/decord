// Module ID: 6954
// Function ID: 6955
// Name: react
// Dependencies: [19, 6950]
// Exports: useBottomSheetModalInternal

// Module 6954 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6950 */;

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
