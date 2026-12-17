// Module ID: 1585
// Function ID: 1586
// Dependencies: [19, 1538, 1586]
// Exports: useScheduleUpdate

// Module 1585
import react2 from "react" /* 1538 */;
import react3 from "react" /* 1586 */;
import react from "react" /* 19 */;


export function useScheduleUpdate(arg0) {
  let closure_129_1;
  let flushUpdates;
  let closure_0 = arg0;
  const context = react.useContext(react2.NavigationBuilderContext);
  ({ scheduleUpdate: closure_129_1, flushUpdates } = context);
  const insertionEffect = react.useInsertionEffect(() => {
    closure_1_1(closure_0);
  });
  const obj = react3;
  const clientLayoutEffect = obj.useClientLayoutEffect(flushUpdates);
}
