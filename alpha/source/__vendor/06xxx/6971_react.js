// Module ID: 6971
// Function ID: 6972
// Name: react
// Dependencies: [19, 6972]
// Exports: useBottomSheet

// Module 6971 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6972 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
