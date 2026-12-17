// Module ID: 7096
// Function ID: 7097
// Name: react
// Dependencies: [19, 7092]
// Exports: useBottomSheetModalInternal

// Module 7096 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7092 */;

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
