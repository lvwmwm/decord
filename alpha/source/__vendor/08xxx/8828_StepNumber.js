// Module ID: 8828
// Function ID: 8829
// Name: StepNumber
// Dependencies: [8821, 19, 17, 21, 8825]
// Exports: StepNumber

// Module 8828 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 8825 */;
import module_8821 from "module_8821" /* 8821 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_8821(react2);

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
