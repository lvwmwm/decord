// Module ID: 6944
// Function ID: 6945
// Name: react
// Dependencies: [19, 6945]
// Exports: useBottomSheet

// Module 6944 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6945 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
