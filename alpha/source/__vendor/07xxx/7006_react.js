// Module ID: 7006
// Function ID: 7007
// Name: react
// Dependencies: [19, 7007]
// Exports: useBottomSheetModal

// Module 7006 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7007 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
