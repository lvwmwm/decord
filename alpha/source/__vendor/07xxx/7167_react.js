// Module ID: 7167
// Function ID: 7168
// Name: react
// Dependencies: [19, 7168]
// Exports: useBottomSheet

// Module 7167 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7168 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
