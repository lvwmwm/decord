// Module ID: 17113
// Function ID: 17114
// Name: ReanimatedScreen
// Dependencies: [19, 21, 1662, 5871]

// Module 17113 (ReanimatedScreen)
import Fragment from "Fragment" /* 21 */;
import InnerScreen from "InnerScreen" /* 5871 */;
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
