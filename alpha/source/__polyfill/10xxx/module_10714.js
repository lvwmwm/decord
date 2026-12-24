// Module ID: 10714
// Function ID: 10715
// Dependencies: [19, 21, 10715, 10718, 10722, 10723, 10724]

// Module 10714
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10715 */;
import useCommonVariables from "useCommonVariables" /* 10718 */;
import react3 from "react" /* 10722 */;
import _mod10723 from "module_10723" /* 10723 */;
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
  const GlobalStateProvider = _mod10723.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
