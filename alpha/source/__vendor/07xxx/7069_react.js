// Module ID: 7069
// Function ID: 7070
// Name: react
// Dependencies: [19, 7070]
// Exports: useBottomSheet

// Module 7069 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7070 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
