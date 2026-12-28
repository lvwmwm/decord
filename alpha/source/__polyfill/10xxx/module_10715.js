// Module ID: 10715
// Function ID: 10716
// Dependencies: [19, 21, 10716, 10719, 10723, 10724, 10725]

// Module 10715
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10716 */;
import useCommonVariables from "useCommonVariables" /* 10719 */;
import react3 from "react" /* 10723 */;
import _mod10724 from "module_10724" /* 10724 */;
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
  const GlobalStateProvider = _mod10724.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
