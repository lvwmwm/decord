// Module ID: 1547
// Function ID: 1548
// Dependencies: [19, 1535, 1548]
// Exports: useNavigation

// Module 1547
import react2 from "react" /* 1535 */;
import react3 from "react" /* 1548 */;
import react from "react" /* 19 */;


export function useNavigation() {
  const context = react.useContext(react2.NavigationContainerRefContext);
  let context1 = react.useContext(react3.NavigationContext);
  if (undefined === context1) {
    if (undefined === context) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Couldn't find a navigation object. Is your component inside NavigationContainer?");
      throw error;
    }
  }
  if (context1 == null) {
    context1 = context;
  }
  return context1;
}
