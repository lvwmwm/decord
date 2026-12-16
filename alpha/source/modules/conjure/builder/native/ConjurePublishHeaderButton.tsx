// Module ID: 19335
// Function ID: 19336
// Name: ConjurePublishHeaderButton
// Dependencies: [19, 21, 19336, 19198, 18952, 2]
// Exports: default

// Module 19335 (ConjurePublishHeaderButton)
import Fragment from "Fragment" /* 21 */;
import ArrowLargeRightIcon from "ArrowLargeRightIcon" /* 18952 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 19336 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let tmp;
const ConjureEditorIconButtonDefault = tmp(19198);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjurePublishHeaderButton.tsx");

export default function ConjurePublishHeaderButton(button) {
  let hint;
  let publish;
  let publishOptions;
  let state;
  let text;
  let variant;
  button = button.button;
  ({ publish, hint } = button);
  ({ publishOptions, state, variant, text } = button);
  let closure_0 = useConjureStartPublishDefault(button.projectId, publish, publishOptions);
  let tmp4Result = null;
  if (null != publish) {
    const obj = {
      IconComponent: ArrowLargeRightIcon.ArrowLargeRightIcon,
      primary: "primary" === variant,
      onPress() {
          return closure_0("header");
        },
      loading: "publishing" === state,
      disabled: publish.disabled,
      accessibilityLabel: text,
      accessibilityHint: hint
    };
    const tmpResult = ConjureEditorIconButtonDefault;
    tmp4Result = jsx(tmpResult, obj);
  }
  return tmp4Result;
};
