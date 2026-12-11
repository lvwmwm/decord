// Module ID: 10499
// Function ID: 10500
// Dependencies: [19, 21, 10500, 10503, 10507, 10508, 10509]

// Module 10499
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10500 */;
import useCommonVariables from "useCommonVariables" /* 10503 */;
import react3 from "react" /* 10507 */;
import _mod10508 from "module_10508" /* 10508 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export default react.forwardRef((defaultIndex, ref) => {
  const obj = react2;
  const initProps = obj.useInitProps(defaultIndex);
  const dataLength = initProps.dataLength;
  const obj2 = useCommonVariables;
  const commonVariables = obj2.useCommonVariables(initProps);
  const obj3 = { dataLength };
  const usePropsErrorBoundary = react3.usePropsErrorBoundary;
  react3;
  const merged = Object.assign(initProps);
  const propsErrorBoundary = usePropsErrorBoundary(obj3);
  const GlobalStateProvider = _mod10508.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
