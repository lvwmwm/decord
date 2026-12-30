// Module ID: 9129
// Function ID: 9130
// Name: StepNumber
// Dependencies: [9122, 19, 17, 21, 9126]
// Exports: StepNumber

// Module 9129 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 9126 */;
import module_9122 from "module_9122" /* 9122 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_9122(react2);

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
