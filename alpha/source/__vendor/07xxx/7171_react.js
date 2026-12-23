// Module ID: 7171
// Function ID: 7172
// Name: react
// Dependencies: [19, 7172]
// Exports: useBottomSheetModal

// Module 7171 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7172 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
