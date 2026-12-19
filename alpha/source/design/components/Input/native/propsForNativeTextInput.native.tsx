// Module ID: 7385
// Function ID: 7386
// Name: _objectWithoutProperties
// Dependencies: [109, 2]
// Exports: propsForNativeTextInput

// Module 7385 (_objectWithoutProperties)
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import size from "module_2" /* 2 */;

let closure_0 = ["disabled", "centered", "round", "clearable", "revealable"];
const result = size.fileFinishedImporting("design/components/Input/native/propsForNativeTextInput.native.tsx");

export function propsForNativeTextInput(inputProps) {
  let centered;
  let clearable;
  let disabled;
  let revealable;
  let round;
  ({ disabled, centered, round, clearable, revealable } = inputProps);
  return _objectWithoutProperties(inputProps, closure_0);
}
