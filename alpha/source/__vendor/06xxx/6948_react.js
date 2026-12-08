// Module ID: 6948
// Function ID: 6949
// Name: react
// Dependencies: [19, 6949]
// Exports: useBottomSheet

// Module 6948 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6949 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
