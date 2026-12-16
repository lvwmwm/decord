// Module ID: 1550
// Function ID: 1551
// Dependencies: [19, 1538, 1551]
// Exports: useNavigation

// Module 1550
import react2 from "react" /* 1538 */;
import react3 from "react" /* 1551 */;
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
