// Module ID: 10354
// Function ID: 10355
// Dependencies: [19, 21, 10355, 10358, 10362, 10363, 10364]

// Module 10354
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10355 */;
import useCommonVariables from "useCommonVariables" /* 10358 */;
import react3 from "react" /* 10362 */;
import _mod10363 from "module_10363" /* 10363 */;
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
  const GlobalStateProvider = _mod10363.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
