// Module ID: 19536
// Function ID: 19537
// Name: ConjurePublishHeaderButton
// Dependencies: [19, 17, 5833, 21, 5396, 1383, 575, 19537, 19542, 19557, 504, 11069, 9064, 5943, 1114, 4497, 12846, 5937, 6865, 2]
// Exports: default

// Module 19536 (ConjurePublishHeaderButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef4497 from "module_4497" /* 4497 */;
import useMeasuredLayoutDefault from "useMeasuredLayout" /* 9064 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 19537 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5833 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let importDefault, key;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles((minWidth) => {
  let obj2;
  let tmp2;
  const obj = { adding: obj2, spinner: { transform: tmp2, marginEnd: nativeDefault.space.PX_4 / 2 } };
  tmp2 = undefined;
  obj2 = { minWidth };
  const obj3 = PlatformUtils;
  if (obj3.isIOS()) {
    const items = [{ scale: 0.8 }];
    tmp2 = items;
  }
  ({ transform: tmp2, marginEnd: nativeDefault.space.PX_4 / 2 });
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjurePublishHeaderButton.tsx");

export default function ConjurePublishHeaderButton(project) {
  let closure_1;
  let hint;
  let items1;
  let publish;
  let publishOptions;
  let state;
  let text;
  let variant;
  project = project.project;
  const button = project.button;
  ({ publish, state, text, hint } = button);
  ({ publishOptions, variant } = button);
  importDefault = useConjureStartPublishDefault(project.id, publish, publishOptions);
  const obj = project(19542);
  const publishReviewStatus = obj.usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj2 = project(19557);
  const conjurePublishChanges = obj2.useConjurePublishChanges(project.id);
  const items = [ActionSheetStore];
  const obj3 = project(504);
  const stateFromStores = obj3.useStateFromStores(items, () => {
    key = key.getKey();
    return key === project(dependencyMap[8]).CONJURE_PUBLISH_CHANGES_SHEET_KEY;
  });
  const obj4 = project(11069);
  let preparingPublish = obj4.usePreparingPublish(project.id);
  const tmp8 = useMeasuredLayoutDefault();
  const onLayout = tmp8.onLayout;
  const tmp9 = closure_6(tmp8.width);
  const obj5 = project(5943);
  const color = obj5.useButtonTextColorStyles("primary").color;
  project(5943);
  if (null == publish) {
    return null;
  } else {
    let stringResult;
    let str7;
    const status = publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    let listed = conjurePublishChanges.listed;
    if (listed) {
      const tmp3Result = project(19542);
      listed = tmp3Result.hasReviewableChanges(conjurePublishChanges);
    }
    let tmp14 = "primary" === variant || listed;
    if ("guild" !== project.install_scope) {
      if (!tmp14) {
        if (!("starting" === publishReviewStatus || "publishing" === state)) {
          if (null == publishReviewStatus) {
            if (!stateFromStores) {
              if (true !== safetyHold) {
                return null;
              }
            }
          }
        }
      }
    }
    let tmp16 = conjurePublishChanges.listed && publish.isUpdate;
    if (tmp16) {
      const tmp3Result4 = project(11069);
      tmp16 = !tmp3Result4.approvalPending(project.id);
    }
    if (tmp16) {
      tmp16 = !tmp15;
    }
    let tmp17 = tmp13;
    if (!tmp17) {
      if (tmp16) {
        tmp14 = listed;
      }
      tmp17 = tmp14;
    }
    if ("up_to_date" === state) {
      if (!tmp17) {
        const intl = tmp3(1114).intl;
        stringResult = intl.string(_modDef4497.JLHlRK);
      }
    }
    let tmp19 = "guild" === project.install_scope;
    if (tmp19) {
      const tmp3Result5 = project(12846);
      tmp19 = "first_publish" === tmp3Result5.conjurePublishReviewReason(project, publish.status, null);
    }
    let tmp20 = tmp19;
    if (tmp20) {
      if (!preparingPublish) {
        preparingPublish = "publishing" === state;
      }
      tmp20 = preparingPublish;
    }
    if (tmp20) {
      const intl2 = tmp3(1114).intl;
      text = intl2.string(tmp(4497).ygxMYI);
    }
    const Button = tmp3(5937).Button;
    if (tmp20) {
      str7 = "primary";
    } else {
      str7 = "secondary";
    }
    let tmp21Result;
    if (tmp20) {
      const ActivityIndicator = tmp3(6865).ActivityIndicator;
      let str8 = 19.2;
      const tmp3Result6 = project(1383);
      if (tmp3Result6.isIOS()) {
        str8 = "small";
      }
      const obj7 = { size: str8, color, style: items1 };
      items1 = [tmp11, tmp9.spinner];
      tmp21Result = tmp21(ActivityIndicator, obj7);
    }
    let tmp23;
    if (tmp19) {
      if (!tmp20) {
        tmp23 = onLayout;
      }
    }
    let fn;
    if (!tmp20) {
      fn = () => closure_1("header");
    }
    let tmp24 = !tmp20;
    if (tmp24) {
      const disabled = publish.disabled || "opening" === publishReviewStatus;
      tmp24 = disabled;
    }
    let str10 = "auto";
    if (tmp20) {
      str10 = "no-hide-descendants";
    }
    if (hint == null) {
      hint = stringResult;
    }
    const tmp21Result3 = <Button size="sm" variant={str7} text={text} icon={tmp21Result} onLayout={tmp23} shrink onPress={fn} loading={!tmp20 && ("starting" === publishReviewStatus || "publishing" === state) && !publish.showsProgress} disabled={tmp24} accessible={!tmp20} importantForAccessibility={str10} accessibilityHint={hint} />;
    let tmp21Result4 = tmp21Result3;
    if (tmp20) {
      const obj8 = { style: tmp9.adding, accessible: true, accessibilityRole: "button", accessibilityLabel: text, accessibilityState: { busy: true, disabled: true }, pointerEvents: "none", children: tmp21Result3 };
      tmp21Result4 = tmp21(View, obj8);
    }
    return tmp21Result4;
  }
};
