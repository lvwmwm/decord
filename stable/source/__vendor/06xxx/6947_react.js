// Module ID: 6947
// Function ID: 6948
// Name: react
// Dependencies: [19, 6948]
// Exports: useBottomSheet

// Module 6947 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6948 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
