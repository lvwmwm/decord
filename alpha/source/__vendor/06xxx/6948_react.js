// Module ID: 6948
// Function ID: 6949
// Name: react
// Dependencies: [19, 6949]
// Exports: useBottomSheetModal

// Module 6948 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6949 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
