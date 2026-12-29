// Module ID: 7177
// Function ID: 7178
// Name: react
// Dependencies: [19, 7173]
// Exports: useBottomSheetModalInternal

// Module 7177 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7173 */;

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
