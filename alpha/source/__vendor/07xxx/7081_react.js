// Module ID: 7081
// Function ID: 7082
// Name: react
// Dependencies: [19, 7077]
// Exports: useBottomSheetModalInternal

// Module 7081 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7077 */;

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
