// Module ID: 16981
// Function ID: 16982
// Name: ReanimatedScreen
// Dependencies: [19, 21, 1662, 5868]

// Module 16981 (ReanimatedScreen)
import Fragment from "Fragment" /* 21 */;
import InnerScreen from "InnerScreen" /* 5868 */;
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
