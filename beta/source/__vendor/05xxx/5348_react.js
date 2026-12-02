// Module ID: 5348
// Function ID: 5349
// Name: react
// Dependencies: [19, 5344]
// Exports: useBottomSheetModalInternal

// Module 5348 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 5344 */;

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
