// Module ID: 10286
// Function ID: 10287
// Dependencies: [19, 21, 10287, 10290, 10294, 10295, 10296]

// Module 10286
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10287 */;
import useCommonVariables from "useCommonVariables" /* 10290 */;
import react3 from "react" /* 10294 */;
import _mod10295 from "module_10295" /* 10295 */;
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
  const GlobalStateProvider = _mod10295.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
