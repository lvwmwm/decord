// Module ID: 5291
// Function ID: 5292
// Name: react
// Dependencies: [19, 5287]
// Exports: useBottomSheetModalInternal

// Module 5291 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 5287 */;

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
