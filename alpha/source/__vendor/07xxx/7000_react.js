// Module ID: 7000
// Function ID: 7001
// Name: react
// Dependencies: [19, 7001]
// Exports: useBottomSheetModal

// Module 7000 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7001 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
