// Module ID: 16518
// Function ID: 16519
// Name: ReanimatedScreen
// Dependencies: [19, 21, 1659, 5707]

// Module 16518 (ReanimatedScreen)
import Fragment from "Fragment" /* 21 */;
import InnerScreen from "InnerScreen" /* 5707 */;
import react from "react" /* 19 */;
import module_1659 from "module_1659" /* 1659 */;

const jsx = Fragment.jsx;
let closure_1 = module_1659.createAnimatedComponent(InnerScreen.InnerScreen);
const forwardRefResult = react.forwardRef((arg0, ref) => {
  const merged = Object.assign(arg0);
  return <closure_1 ref={arg1} />;
});
forwardRefResult.displayName = "ReanimatedScreen";

export default forwardRefResult;
