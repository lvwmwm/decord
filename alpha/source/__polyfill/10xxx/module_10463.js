// Module ID: 10463
// Function ID: 10464
// Dependencies: [19, 21, 10464, 10467, 10471, 10472, 10473]

// Module 10463
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10464 */;
import useCommonVariables from "useCommonVariables" /* 10467 */;
import react3 from "react" /* 10471 */;
import _mod10472 from "module_10472" /* 10472 */;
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
  const GlobalStateProvider = _mod10472.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
