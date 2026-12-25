// Module ID: 16994
// Function ID: 16995
// Name: ReanimatedScreen
// Dependencies: [19, 21, 1662, 5870]

// Module 16994 (ReanimatedScreen)
import Fragment from "Fragment" /* 21 */;
import InnerScreen from "InnerScreen" /* 5870 */;
import react from "react" /* 19 */;
import module_1662 from "module_1662" /* 1662 */;

const jsx = Fragment.jsx;
let closure_1 = module_1662.createAnimatedComponent(InnerScreen.InnerScreen);
const forwardRefResult = react.forwardRef((arg0, ref) => {
  const merged = Object.assign(arg0);
  return <closure_1 ref={arg1} />;
});
forwardRefResult.displayName = "ReanimatedScreen";

export default forwardRefResult;
