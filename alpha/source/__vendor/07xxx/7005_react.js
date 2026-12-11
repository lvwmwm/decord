// Module ID: 7005
// Function ID: 7006
// Name: react
// Dependencies: [19, 7006]
// Exports: useBottomSheetModal

// Module 7005 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7006 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
