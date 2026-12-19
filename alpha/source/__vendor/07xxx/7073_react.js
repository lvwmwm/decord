// Module ID: 7073
// Function ID: 7074
// Name: react
// Dependencies: [19, 7074]
// Exports: useBottomSheetModal

// Module 7073 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7074 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
