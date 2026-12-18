// Module ID: 9041
// Function ID: 9042
// Name: StepNumber
// Dependencies: [9034, 19, 17, 21, 9038]
// Exports: StepNumber

// Module 9041 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 9038 */;
import module_9034 from "module_9034" /* 9034 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_9034(react2);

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
