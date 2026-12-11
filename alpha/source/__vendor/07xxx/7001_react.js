// Module ID: 7001
// Function ID: 7002
// Name: react
// Dependencies: [19, 7002]
// Exports: useBottomSheet

// Module 7001 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7002 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
