// Module ID: 7072
// Function ID: 7073
// Name: react
// Dependencies: [19, 7073]
// Exports: useBottomSheet

// Module 7072 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7073 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
