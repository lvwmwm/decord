// Module ID: 19456
// Function ID: 19457
// Name: ConjurePublishHeaderButton
// Dependencies: [19, 17, 5765, 21, 5327, 1382, 575, 19457, 19462, 19477, 504, 10979, 8978, 5875, 1114, 4462, 12599, 5869, 6797, 2]
// Exports: default

// Module 19456 (ConjurePublishHeaderButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import _modDef4462 from "module_4462" /* 4462 */;
import useMeasuredLayoutDefault from "useMeasuredLayout" /* 8978 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 19457 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5765 */;
import createStyles from "createStyles" /* 5327 */;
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
  const obj = project(19462);
  const publishReviewStatus = obj.usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj2 = project(19477);
  const conjurePublishChanges = obj2.useConjurePublishChanges(project.id);
  const items = [ActionSheetStore];
  const obj3 = project(504);
  const stateFromStores = obj3.useStateFromStores(items, () => {
    key = key.getKey();
    return key === project(dependencyMap[8]).CONJURE_PUBLISH_CHANGES_SHEET_KEY;
  });
  const obj4 = project(10979);
  let preparingPublish = obj4.usePreparingPublish(project.id);
  const tmp8 = useMeasuredLayoutDefault();
  const onLayout = tmp8.onLayout;
  const tmp9 = closure_6(tmp8.width);
  const obj5 = project(5875);
  const color = obj5.useButtonTextColorStyles("primary").color;
  project(5875);
  if (null == publish) {
    return null;
  } else {
    let stringResult;
    let str6;
    let listed = conjurePublishChanges.listed;
    if (listed) {
      const tmp3Result = project(19462);
      listed = tmp3Result.hasReviewableChanges(conjurePublishChanges);
    }
    let tmp13 = "primary" === variant || listed;
    if ("guild" !== project.install_scope) {
      if (!tmp13) {
        if (!("starting" === publishReviewStatus || "publishing" === state)) {
          if (null == publishReviewStatus) {
            if (!stateFromStores) {
              return null;
            }
          }
        }
      }
    }
    let tmp14 = conjurePublishChanges.listed && publish.isUpdate;
    if (tmp14) {
      const tmp3Result4 = project(10979);
      tmp14 = !tmp3Result4.approvalPending(project.id);
    }
    let tmp15 = tmp12;
    if (!tmp15) {
      if (tmp14) {
        tmp13 = listed;
      }
      tmp15 = tmp13;
    }
    if ("up_to_date" === state) {
      if (!tmp15) {
        const intl = tmp3(1114).intl;
        stringResult = intl.string(_modDef4462.JLHlRK);
      }
    }
    let tmp17 = "guild" === project.install_scope;
    if (tmp17) {
      const tmp3Result5 = project(12599);
      tmp17 = "first_publish" === tmp3Result5.conjurePublishReviewReason(project, publish.status, null);
    }
    let tmp18 = tmp17;
    if (tmp18) {
      if (!preparingPublish) {
        preparingPublish = "publishing" === state;
      }
      tmp18 = preparingPublish;
    }
    if (tmp18) {
      const intl2 = tmp3(1114).intl;
      text = intl2.string(tmp(4462).ygxMYI);
    }
    const Button = tmp3(5869).Button;
    if (tmp18) {
      str6 = "primary";
    } else {
      str6 = "secondary";
    }
    let tmp19Result;
    if (tmp18) {
      const ActivityIndicator = tmp3(6797).ActivityIndicator;
      let str7 = 16;
      const tmp3Result6 = project(1382);
      if (tmp3Result6.isIOS()) {
        str7 = "small";
      }
      const obj7 = { size: str7, color, style: items1 };
      items1 = [tmp11, tmp9.spinner];
      tmp19Result = tmp19(ActivityIndicator, obj7);
    }
    let tmp21;
    if (tmp17) {
      if (!tmp18) {
        tmp21 = onLayout;
      }
    }
    let fn;
    if (!tmp18) {
      fn = () => closure_1("header");
    }
    let tmp22 = !tmp18;
    if (tmp22) {
      const disabled = publish.disabled || "opening" === publishReviewStatus;
      tmp22 = disabled;
    }
    let str9 = "auto";
    if (tmp18) {
      str9 = "no-hide-descendants";
    }
    if (hint == null) {
      hint = stringResult;
    }
    const tmp19Result3 = <Button size="sm" variant={str6} text={text} icon={tmp19Result} onLayout={tmp21} shrink onPress={fn} loading={!tmp18 && ("starting" === publishReviewStatus || "publishing" === state) && !publish.showsProgress} disabled={tmp22} accessible={!tmp18} importantForAccessibility={str9} accessibilityHint={hint} />;
    let tmp19Result4 = tmp19Result3;
    if (tmp18) {
      const obj8 = { style: tmp9.adding, accessible: true, accessibilityRole: "button", accessibilityLabel: text, accessibilityState: { busy: true, disabled: true }, pointerEvents: "none", children: tmp19Result3 };
      tmp19Result4 = tmp19(View, obj8);
    }
    return tmp19Result4;
  }
};
