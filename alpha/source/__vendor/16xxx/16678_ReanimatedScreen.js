// Module ID: 16678
// Function ID: 16679
// Name: ReanimatedScreen
// Dependencies: [19, 21, 1661, 5791]

// Module 16678 (ReanimatedScreen)
import Fragment from "Fragment" /* 21 */;
import InnerScreen from "InnerScreen" /* 5791 */;
import react from "react" /* 19 */;
import module_1661 from "module_1661" /* 1661 */;

const jsx = Fragment.jsx;
let closure_1 = module_1661.createAnimatedComponent(InnerScreen.InnerScreen);
const forwardRefResult = react.forwardRef((arg0, ref) => {
  const merged = Object.assign(arg0);
  return <closure_1 ref={arg1} />;
});
forwardRefResult.displayName = "ReanimatedScreen";

export default forwardRefResult;
