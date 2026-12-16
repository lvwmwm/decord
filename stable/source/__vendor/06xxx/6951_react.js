// Module ID: 6951
// Function ID: 6952
// Name: react
// Dependencies: [19, 6952]
// Exports: useBottomSheetModal

// Module 6951 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6952 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
