// Module ID: 6996
// Function ID: 6997
// Name: react
// Dependencies: [19, 6997]
// Exports: useBottomSheet

// Module 6996 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6997 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
