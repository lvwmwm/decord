// Module ID: 7172
// Function ID: 7173
// Name: react
// Dependencies: [19, 7173]
// Exports: useBottomSheetModal

// Module 7172 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7173 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
