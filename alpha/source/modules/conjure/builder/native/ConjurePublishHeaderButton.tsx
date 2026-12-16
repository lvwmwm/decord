// Module ID: 19340
// Function ID: 19341
// Name: ConjurePublishHeaderButton
// Dependencies: [19, 21, 19341, 5845, 2]
// Exports: default

// Module 19340 (ConjurePublishHeaderButton)
import Fragment from "Fragment" /* 21 */;
import components_Button_Button from "components/Button/Button" /* 5845 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 19341 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjurePublishHeaderButton.tsx");

export default function ConjurePublishHeaderButton(button) {
  let hint;
  let publish;
  let publishOptions;
  let state;
  let text;
  let tmp5;
  let variant;
  button = button.button;
  ({ publish, hint } = button);
  ({ publishOptions, state, variant, text } = button);
  let closure_0 = useConjureStartPublishDefault(button.projectId, publish, publishOptions);
  let tmp3Result = null;
  if (null != publish) {
    const obj = {
      size: "sm",
      variant,
      text,
      shrink: true,
      onPress() {
          return closure_0("header");
        },
      loading: tmp5,
      disabled: publish.disabled,
      accessibilityHint: hint
    };
    tmp5 = "publishing" === state;
    const Button = components_Button_Button.Button;
    const tmp3 = jsx;
    if (tmp5) {
      tmp5 = !publish.showsProgress;
    }
    tmp3Result = tmp3(Button, obj);
  }
  return tmp3Result;
};
