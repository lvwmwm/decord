// Module ID: 6980
// Function ID: 6981
// Name: react
// Dependencies: [19, 6976]
// Exports: useBottomSheetModalInternal

// Module 6980 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6976 */;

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
