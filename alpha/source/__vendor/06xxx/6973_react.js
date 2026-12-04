// Module ID: 6973
// Function ID: 6974
// Name: react
// Dependencies: [19, 6974]
// Exports: useBottomSheetModal

// Module 6973 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6974 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
