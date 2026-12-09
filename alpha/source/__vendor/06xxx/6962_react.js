// Module ID: 6962
// Function ID: 6963
// Name: react
// Dependencies: [19, 6963]
// Exports: useBottomSheet

// Module 6962 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 6963 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
