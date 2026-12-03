// Module ID: 6904
// Function ID: 6905
// Name: react
// Dependencies: [19, 6905]
// Exports: useBottomSheet

// Module 6904 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6905 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
