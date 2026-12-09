// Module ID: 19256
// Function ID: 19257
// Name: ConjurePublishCtaCard
// Dependencies: [19, 21, 18909, 5707, 5722, 10767, 19071, 19257, 5708, 2]
// Exports: default

// Module 19256 (ConjurePublishCtaCard)
import Stack_Stack from "Stack/Stack" /* 5707 */;
import components_Button_Button from "components/Button/Button" /* 5722 */;
import useConjurePublishActionDefault from "useConjurePublishAction" /* 10767 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 18909 */;
import conjurePublishCard from "conjurePublishCard" /* 19071 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let tmp;
const ConjureTipInlineCalloutDefault = tmp(19257);
function PublishCta(publish) {
  let tmp2;
  publish = publish.publish;
  let closure_0 = useConjureStartPublishDefault(publish.projectId, publish);
  const Stack = Stack_Stack.Stack;
  const obj = {
    text: publish.label,
    variant: "primary",
    size: "sm",
    loading: tmp2,
    onPress() {
      return closure_0("card");
    }
  };
  tmp2 = "publishing" === publish.state;
  const Button = components_Button_Button.Button;
  if (tmp2) {
    tmp2 = !publish.showsProgress;
  }
  const obj2 = { direction: "horizontal", children: _false(Button, obj) };
  return _false(Stack, obj2);
}
({ jsx: c3, jsxs: closure_4 } = Fragment);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishCtaCard.tsx");

export default function ConjurePublishCtaCard(projectId) {
  let obj5;
  projectId = projectId.projectId;
  const cta = projectId.cta;
  const tmp3 = useConjurePublishActionDefault(projectId);
  let tmp6Result2 = null;
  if (null != tmp3) {
    tmp6Result2 = null;
    const obj = conjurePublishCard;
    if (obj.isConjurePublishCtaVisible(tmp3, cta)) {
      const obj2 = { projectId, publish: tmp3 };
      const tmpResult = ConjureTipInlineCalloutDefault;
      const Stack = tmp5(5707).Stack;
      const items = [_false(PublishCta, obj2), ];
      let tmp6Result = null;
      const tmp8 = React3;
      if (null != tmp3.failure) {
        const obj3 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: tmp3.failure };
        tmp6Result = tmp6(tmp5(5708).Text, obj3);
      }
      const obj4 = { children: tmp8(Stack, obj5) };
      obj5 = { spacing: 12, children: items };
      items[1] = tmp6Result;
      tmp6Result2 = tmp6(tmpResult, obj4);
    }
  }
  return tmp6Result2;
};
