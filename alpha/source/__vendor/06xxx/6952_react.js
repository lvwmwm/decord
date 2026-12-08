// Module ID: 6952
// Function ID: 6953
// Name: react
// Dependencies: [19, 6953]
// Exports: useBottomSheetModal

// Module 6952 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 6953 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
