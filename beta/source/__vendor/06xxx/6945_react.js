// Module ID: 6945
// Function ID: 6946
// Name: react
// Dependencies: [19, 6946]
// Exports: useBottomSheet

// Module 6945 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6946 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
