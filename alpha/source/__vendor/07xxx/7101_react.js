// Module ID: 7101
// Function ID: 7102
// Name: react
// Dependencies: [19, 7102]
// Exports: useBottomSheetModal

// Module 7101 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7102 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
