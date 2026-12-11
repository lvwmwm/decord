// Module ID: 8924
// Function ID: 8925
// Name: StepNumber
// Dependencies: [8917, 19, 17, 21, 8921]
// Exports: StepNumber

// Module 8924 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 8921 */;
import module_8917 from "module_8917" /* 8917 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_8917(react2);

export function StepNumber(arg0) {
  let i;
  let index;
  let style;
  ({ i, index, style } = arg0);
  const jsx = Fragment.jsx;
  const View = react_native.View;
  ({ testID: "" + index + "th-step", style, children: i });
  return <View style={styles.styles.stepNumber}>{null}</View>;
}
