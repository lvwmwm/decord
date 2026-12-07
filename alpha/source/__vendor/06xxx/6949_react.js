// Module ID: 6949
// Function ID: 6950
// Name: react
// Dependencies: [19, 6950]
// Exports: useBottomSheetModal

// Module 6949 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6950 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
