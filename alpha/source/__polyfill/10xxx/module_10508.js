// Module ID: 10508
// Function ID: 10509
// Dependencies: [19, 21, 10509, 10512, 10516, 10517, 10518]

// Module 10508
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10509 */;
import useCommonVariables from "useCommonVariables" /* 10512 */;
import react3 from "react" /* 10516 */;
import _mod10517 from "module_10517" /* 10517 */;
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
  const GlobalStateProvider = _mod10517.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
