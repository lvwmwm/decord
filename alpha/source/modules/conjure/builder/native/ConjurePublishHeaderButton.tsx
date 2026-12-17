// Module ID: 19375
// Function ID: 19376
// Name: ConjurePublishHeaderButton
// Dependencies: [19, 5756, 21, 19376, 19381, 19392, 504, 10958, 1114, 4454, 5860, 2]
// Exports: default

// Module 19375 (ConjurePublishHeaderButton)
import Fragment from "Fragment" /* 21 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 19376 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5756 */;
import size from "module_2" /* 2 */;

let importDefault;

let tmp;
const _modDef4454 = tmp(4454);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjurePublishHeaderButton.tsx");

export default function ConjurePublishHeaderButton(project) {
  let closure_1;
  let disabled;
  let hint;
  let publish;
  let publishOptions;
  let state;
  let text;
  let variant;
  project = project.project;
  const button = project.button;
  importDefault = undefined;
  ({ publish, state, hint } = button);
  ({ publishOptions, variant, text } = button);
  importDefault = useConjureStartPublishDefault(project.id, publish, publishOptions);
  const obj = project(19381);
  const publishReviewStatus = obj.usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj2 = project(19392);
  const conjurePublishChanges = obj2.useConjurePublishChanges(project.id);
  project(504);
  [][0] = ActionSheetStore;
  if (null == publish) {
    return null;
  } else {
    let stringResult;
    let tmp8 = "starting" === publishReviewStatus || "publishing" === state;
    let listed = conjurePublishChanges.listed;
    if (listed) {
      const tmp3Result = project(19381);
      listed = tmp3Result.hasReviewableChanges(conjurePublishChanges);
    }
    let tmp9 = "primary" === variant || listed;
    if ("guild" !== project.install_scope) {
      if (!tmp9) {
        if (!tmp8) {
          if (null == publishReviewStatus) {
            if (!tmp7) {
              return null;
            }
          }
        }
      }
    }
    let tmp10 = conjurePublishChanges.listed && publish.isUpdate;
    if (tmp10) {
      const tmp3Result2 = project(10958);
      tmp10 = !tmp3Result2.approvalPending(project.id);
    }
    let tmp11 = tmp8;
    if (!tmp11) {
      if (tmp10) {
        tmp9 = listed;
      }
      tmp11 = tmp9;
    }
    if ("up_to_date" === state) {
      if (!tmp11) {
        const intl = tmp3(1114).intl;
        stringResult = intl.string(_modDef4454.JLHlRK);
      }
    }
    let str5 = "secondary";
    const Button = tmp3(5860).Button;
    const tmp13 = jsx;
    if (tmp11) {
      str5 = "primary";
    }
    const obj3 = {
      size: "sm",
      variant: str5,
      text,
      shrink: true,
      onPress() {
          return closure_1("header");
        },
      loading: tmp8,
      disabled,
      accessibilityHint: hint
    };
    if (tmp8) {
      tmp8 = !publish.showsProgress;
    }
    disabled = publish.disabled || "opening" === publishReviewStatus;
    if (hint == null) {
      hint = stringResult;
    }
    return tmp13(Button, obj3);
  }
};
