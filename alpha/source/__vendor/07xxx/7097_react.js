// Module ID: 7097
// Function ID: 7098
// Name: react
// Dependencies: [19, 7098]
// Exports: useBottomSheet

// Module 7097 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7098 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
