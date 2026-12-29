// Module ID: 7168
// Function ID: 7169
// Name: react
// Dependencies: [19, 7169]
// Exports: useBottomSheet

// Module 7168 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7169 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
