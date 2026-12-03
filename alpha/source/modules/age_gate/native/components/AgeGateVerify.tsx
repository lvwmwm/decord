// Module ID: 20221
// Function ID: 20222
// Name: AgeGateVerify
// Dependencies: [19, 21, 5154, 575, 11424, 5814, 5686, 7939, 5808, 7527, 5672, 6000, 2]
// Exports: default

// Module 20221 (AgeGateVerify)
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5672 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5808 */;
import AgeGateUtils from "AgeGateUtils" /* 5814 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7939 */;
import GatedContent from "GatedContent" /* 11424 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
let obj3;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, header: { textAlign: "center" }, body: { textAlign: "center" }, buttonWrapper: obj3 };
obj2 = { padding: nativeDefault.space.PX_16, flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { width: "100%", maxWidth: GatedContent.BUTTON_GROUP_MAX_WIDTH };
let closure_5 = createStyles(obj);
let result = size.fileFinishedImporting("modules/age_gate/native/components/AgeGateVerify.tsx");

export default function AgeGateVerify(onBack) {
  let items;
  let items2;
  let verifyAgreementButtonText;
  let verifyDisagreementButtonText;
  let verifyEmphasiseDisagree;
  let verifyGateDescription;
  let verifyTitle;
  onBack = onBack.onBack;
  const source = onBack.source;
  const tmp = closure_5();
  let obj = AgeGateUtils;
  const ageGateVerifyContent = obj.useAgeGateVerifyContent(source);
  ({ verifyAgreementButtonText, verifyDisagreementButtonText, verifyEmphasiseDisagree } = ageGateVerifyContent);
  let tmp6Result = null;
  ({ verifyGateDescription, verifyTitle } = ageGateVerifyContent);
  if (null != verifyAgreementButtonText) {
    let str = "primary";
    const Button = tmp2(5686).Button;
    const tmp6 = _false;
    if (true === verifyEmphasiseDisagree) {
      str = "secondary";
    }
    let obj2 = {
      variant: str,
      text: verifyAgreementButtonText,
      onPress: function handleConfirm() {
          const obj = AgeVerificationActionCreatorsDefault;
          const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.NSFW_AGE_GATE };
          const result = obj.showAgeVerificationGetStartedModal(obj2);
        }
    };
    tmp6Result = tmp6(Button, obj2, "agree");
  }
  let tmp8Result = null;
  if (null != verifyDisagreementButtonText) {
    tmp8Result = null;
    if (null != onBack) {
      let str3 = "secondary";
      const Button2 = tmp2(5686).Button;
      const tmp8 = _false;
      if (true === verifyEmphasiseDisagree) {
        str3 = "primary";
      }
      const obj3 = { variant: str3, text: verifyDisagreementButtonText, onPress: onBack };
      tmp8Result = tmp8(Button2, obj3, "disagree");
    }
  }
  const obj4 = { top: true, style: tmp.container, children: items };
  const SafeAreaPaddingView = tmp2(7527).SafeAreaPaddingView;
  items = [, , ];
  const obj5 = { style: tmp.header, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: verifyTitle };
  items[0] = _false(Text_Text.Heading, obj5);
  const obj6 = { style: tmp.body, variant: "body-md/medium", color: "interactive-text-default", children: verifyGateDescription };
  items[1] = _false(Text_Text.Text, obj6);
  let tmp10Result = null != tmp6Result || null != tmp8Result;
  const tmp10 = _false;
  const tmp9 = React3;
  if (tmp10Result) {
    const obj7 = { style: tmp.buttonWrapper, children: items2 };
    const ButtonGroup = tmp2(6000).ButtonGroup;
    if (true === verifyEmphasiseDisagree) {
      const items1 = [tmp8Result, tmp6Result];
      items2 = items1;
    } else {
      items2 = [tmp6Result, tmp8Result];
    }
    tmp10Result = tmp10(ButtonGroup, obj7);
  }
  items[2] = tmp10Result;
  return tmp9(SafeAreaPaddingView, obj4);
};
