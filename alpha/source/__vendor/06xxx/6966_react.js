// Module ID: 6966
// Function ID: 6967
// Name: react
// Dependencies: [19, 6967]
// Exports: useBottomSheetModal

// Module 6966 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6967 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
