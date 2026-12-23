// Module ID: 10709
// Function ID: 10710
// Dependencies: [19, 21, 10710, 10713, 10717, 10718, 10719]

// Module 10709
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10710 */;
import useCommonVariables from "useCommonVariables" /* 10713 */;
import react3 from "react" /* 10717 */;
import _mod10718 from "module_10718" /* 10718 */;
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
  const GlobalStateProvider = _mod10718.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
