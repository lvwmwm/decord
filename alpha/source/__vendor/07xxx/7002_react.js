// Module ID: 7002
// Function ID: 7003
// Name: react
// Dependencies: [19, 7003]
// Exports: useBottomSheet

// Module 7002 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7003 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
