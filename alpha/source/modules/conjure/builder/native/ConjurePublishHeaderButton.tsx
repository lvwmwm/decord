// Module ID: 19551
// Function ID: 19552
// Name: ConjurePublishHeaderButton
// Dependencies: [19, 17, 5835, 21, 5398, 1383, 575, 19552, 19561, 19553, 19556, 504, 11074, 9068, 5945, 1114, 4499, 12856, 5939, 6867, 2]
// Exports: default

// Module 19551 (ConjurePublishHeaderButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef4499 from "module_4499" /* 4499 */;
import useMeasuredLayoutDefault from "useMeasuredLayout" /* 9068 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 19552 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
import createStyles from "createStyles" /* 5398 */;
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
  const obj = project(19561);
  const publishReviewStatus = obj.usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj2 = project(19553);
  const conjurePublishStarting = obj2.useConjurePublishStarting(project.id);
  const obj3 = project(19556);
  const conjurePublishChanges = obj3.useConjurePublishChanges(project.id);
  const items = [ActionSheetStore];
  const obj4 = project(504);
  const stateFromStores = obj4.useStateFromStores(items, () => {
    key = key.getKey();
    return key === project(dependencyMap[8]).CONJURE_PUBLISH_CHANGES_SHEET_KEY;
  });
  const obj5 = project(11074);
  let preparingPublish = obj5.usePreparingPublish(project.id);
  const tmp9 = useMeasuredLayoutDefault();
  const onLayout = tmp9.onLayout;
  const tmp10 = closure_6(tmp9.width);
  const obj6 = project(5945);
  const color = obj6.useButtonTextColorStyles("primary").color;
  project(5945);
  if (null == publish) {
    return null;
  } else {
    let stringResult;
    let str6;
    const status = publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    let listed = conjurePublishChanges.listed;
    if (listed) {
      const tmp3Result = project(19561);
      listed = tmp3Result.hasReviewableChanges(conjurePublishChanges);
    }
    let tmp15 = "primary" === variant || listed;
    if ("guild" !== project.install_scope) {
      if (!tmp15) {
        if (!(conjurePublishStarting || "publishing" === state)) {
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
    let tmp17 = conjurePublishChanges.listed && publish.isUpdate;
    if (tmp17) {
      const tmp3Result4 = project(11074);
      tmp17 = !tmp3Result4.approvalPending(project.id);
    }
    if (tmp17) {
      tmp17 = !tmp16;
    }
    let tmp18 = tmp14;
    if (!tmp18) {
      if (tmp17) {
        tmp15 = listed;
      }
      tmp18 = tmp15;
    }
    if ("up_to_date" === state) {
      if (!tmp18) {
        const intl = tmp3(1114).intl;
        stringResult = intl.string(_modDef4499.JLHlRK);
      }
    }
    let tmp20 = "guild" === project.install_scope;
    if (tmp20) {
      const tmp3Result5 = project(12856);
      tmp20 = "first_publish" === tmp3Result5.conjurePublishReviewReason(project, publish.status, null);
    }
    let tmp21 = tmp20;
    if (tmp21) {
      if (!preparingPublish) {
        preparingPublish = "publishing" === state;
      }
      tmp21 = preparingPublish;
    }
    if (tmp21) {
      const intl2 = tmp3(1114).intl;
      text = intl2.string(tmp(4499).ygxMYI);
    }
    const Button = tmp3(5939).Button;
    if (tmp21) {
      str6 = "primary";
    } else {
      str6 = "secondary";
    }
    let tmp22Result;
    if (tmp21) {
      const ActivityIndicator = tmp3(6867).ActivityIndicator;
      let str7 = 19.2;
      const tmp3Result6 = project(1383);
      if (tmp3Result6.isIOS()) {
        str7 = "small";
      }
      const obj8 = { size: str7, color, style: items1 };
      items1 = [tmp12, tmp10.spinner];
      tmp22Result = tmp22(ActivityIndicator, obj8);
    }
    let tmp24;
    if (tmp20) {
      if (!tmp21) {
        tmp24 = onLayout;
      }
    }
    let fn;
    if (!tmp21) {
      fn = () => closure_1("header");
    }
    let tmp25 = !tmp21;
    if (tmp25) {
      const disabled = publish.disabled || "opening" === publishReviewStatus;
      tmp25 = disabled;
    }
    let str9 = "auto";
    if (tmp21) {
      str9 = "no-hide-descendants";
    }
    if (hint == null) {
      hint = stringResult;
    }
    const tmp22Result3 = <Button size="sm" variant={str6} text={text} icon={tmp22Result} onLayout={tmp24} shrink onPress={fn} loading={!tmp21 && (conjurePublishStarting || "publishing" === state) && !publish.showsProgress} disabled={tmp25} accessible={!tmp21} importantForAccessibility={str9} accessibilityHint={hint} />;
    let tmp22Result4 = tmp22Result3;
    if (tmp21) {
      const obj9 = { style: tmp10.adding, accessible: true, accessibilityRole: "button", accessibilityLabel: text, accessibilityState: { busy: true, disabled: true }, pointerEvents: "none", children: tmp22Result3 };
      tmp22Result4 = tmp22(View, obj9);
    }
    return tmp22Result4;
  }
};
