// Module ID: 9132
// Function ID: 9133
// Name: StepNumber
// Dependencies: [9125, 19, 17, 21, 9129]
// Exports: StepNumber

// Module 9132 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 9129 */;
import module_9125 from "module_9125" /* 9125 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_9125(react2);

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
