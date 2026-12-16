// Module ID: 9016
// Function ID: 9017
// Name: StepNumber
// Dependencies: [9009, 19, 17, 21, 9013]
// Exports: StepNumber

// Module 9016 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 9013 */;
import module_9009 from "module_9009" /* 9009 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_9009(react2);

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
