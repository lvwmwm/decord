// Module ID: 8866
// Function ID: 8867
// Name: StepNumber
// Dependencies: [8859, 19, 17, 21, 8863]
// Exports: StepNumber

// Module 8866 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 8863 */;
import module_8859 from "module_8859" /* 8859 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_8859(react2);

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
