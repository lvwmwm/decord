// Module ID: 6969
// Function ID: 6970
// Name: react
// Dependencies: [19, 6970]
// Exports: useBottomSheet

// Module 6969 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6970 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
