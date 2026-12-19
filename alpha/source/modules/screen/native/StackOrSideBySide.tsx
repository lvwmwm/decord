// Module ID: 10840
// Function ID: 10841
// Name: StackOrSideBySide
// Dependencies: [19, 17, 21, 5299, 5449, 2]
// Exports: default

// Module 10840 (StackOrSideBySide)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import useWindowSizeClassifier from "useWindowSizeClassifier" /* 5449 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_4 = createStyles.createStyles({ sideBySide: { flexDirection: "row" } });
const result = size.fileFinishedImporting("modules/screen/native/StackOrSideBySide.tsx");

export default function StackOrSideBySide(arg0) {
  let children;
  let style;
  ({ style, children } = arg0);
  const tmp = closure_4();
  const obj = useWindowSizeClassifier;
  const windowHeightClassifier = obj.useWindowHeightClassifier();
  const tmp3 = windowHeightClassifier === useWindowSizeClassifier.WindowHeightClassifier.COMPACT;
  const style1 = [style, ];
  let sideBySide = tmp3;
  const tmp4 = jsx;
  const tmp5 = View;
  if (tmp3) {
    sideBySide = tmp.sideBySide;
  }
  style1[1] = sideBySide;
  let str = "stacked";
  if (tmp3) {
    str = "side-by-side";
  }
  return tmp4(tmp5, { style: style1, children }, str);
};
