// Module ID: 5343
// Function ID: 5344
// Name: react
// Dependencies: [19, 5344]
// Exports: useBottomSheetModal

// Module 5343 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 5344 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
