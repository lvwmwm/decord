// Module ID: 8872
// Function ID: 8873
// Name: StepNumber
// Dependencies: [8865, 19, 17, 21, 8869]
// Exports: StepNumber

// Module 8872 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 8869 */;
import module_8865 from "module_8865" /* 8865 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_8865(react2);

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
