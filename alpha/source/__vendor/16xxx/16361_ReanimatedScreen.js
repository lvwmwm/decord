// Module ID: 16361
// Function ID: 16362
// Name: ReanimatedScreen
// Dependencies: [19, 21, 1658, 5652]

// Module 16361 (ReanimatedScreen)
import Fragment from "Fragment" /* 21 */;
import InnerScreen from "InnerScreen" /* 5652 */;
import react from "react" /* 19 */;
import module_1658 from "module_1658" /* 1658 */;

const jsx = Fragment.jsx;
let closure_1 = module_1658.createAnimatedComponent(InnerScreen.InnerScreen);
const forwardRefResult = react.forwardRef((arg0, ref) => {
  const merged = Object.assign(arg0);
  return <closure_1 ref={arg1} />;
});
forwardRefResult.displayName = "ReanimatedScreen";

export default forwardRefResult;
