// Module ID: 10353
// Function ID: 10354
// Dependencies: [19, 21, 10354, 10357, 10361, 10362, 10363]

// Module 10353
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10354 */;
import useCommonVariables from "useCommonVariables" /* 10357 */;
import react3 from "react" /* 10361 */;
import _mod10362 from "module_10362" /* 10362 */;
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
  const GlobalStateProvider = _mod10362.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
