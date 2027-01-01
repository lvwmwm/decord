// Module ID: 19699
// Function ID: 19700
// Name: ConjurePublishHeaderButton
// Dependencies: [19, 17, 5836, 21, 5398, 19698, 575, 1383, 19700, 19706, 19701, 19720, 504, 11090, 9067, 5946, 1114, 4499, 13071, 5941, 6868, 2]
// Exports: default

// Module 19699 (ConjurePublishHeaderButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef4499 from "module_4499" /* 4499 */;
import useMeasuredLayoutDefault from "useMeasuredLayout" /* 9067 */;
import ConjureEditorIconButton from "ConjureEditorIconButton" /* 19698 */;
import useConjureStartPublishDefault from "useConjureStartPublish" /* 19700 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5836 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let importDefault, key;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles((minWidth) => {
  let obj2;
  let tmp3;
  const obj = { adding: obj2, pill: { minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg, minWidth: nativeDefault.space.PX_64, borderRadius: nativeDefault.radii.lg, paddingHorizontal: nativeDefault.space.PX_16 }, spinner: { transform: tmp3, marginEnd: tmp2(575).space.PX_4 / 2 } };
  obj2 = { minWidth };
  ({ minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg, minWidth: nativeDefault.space.PX_64, borderRadius: nativeDefault.radii.lg, paddingHorizontal: nativeDefault.space.PX_16 });
  tmp3 = undefined;
  const obj4 = PlatformUtils;
  if (obj4.isIOS()) {
    const items = [{ scale: 0.8 }];
    tmp3 = items;
  }
  ({ transform: tmp3, marginEnd: nativeDefault.space.PX_4 / 2 });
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
  const obj = project(19706);
  const publishReviewStatus = obj.usePublishReviewStatus((arg0) => arg0[project.id]);
  const obj2 = project(19701);
  const conjurePublishStarting = obj2.useConjurePublishStarting(project.id);
  const obj3 = project(19720);
  const conjurePublishHeaderVariant = obj3.useConjurePublishHeaderVariant(project.id, button);
  const items = [ActionSheetStore];
  const obj4 = project(504);
  const stateFromStores = obj4.useStateFromStores(items, () => {
    key = key.getKey();
    return key === project(dependencyMap[9]).CONJURE_PUBLISH_CHANGES_SHEET_KEY;
  });
  const obj5 = project(11090);
  let preparingPublish = obj5.usePreparingPublish(project.id);
  const tmp9 = useMeasuredLayoutDefault();
  const onLayout = tmp9.onLayout;
  const tmp10 = closure_6(tmp9.width);
  const obj6 = project(5946);
  const color = obj6.useButtonTextColorStyles("primary").color;
  project(5946);
  if (null == publish) {
    return null;
  } else {
    let safetyHold;
    let stringResult;
    let str6;
    const status = publish.status;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    if ("guild" !== project.install_scope) {
      if ("primary" !== variant) {
        if ("primary" !== conjurePublishHeaderVariant) {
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
    }
    if ("up_to_date" === state) {
      if (!(conjurePublishStarting || "publishing" === state || "primary" === conjurePublishHeaderVariant)) {
        const intl = tmp3(1114).intl;
        stringResult = intl.string(_modDef4499.JLHlRK);
      }
    }
    let tmp16 = "guild" === project.install_scope;
    if (tmp16) {
      const tmp3Result = project(13071);
      tmp16 = "first_publish" === tmp3Result.conjurePublishReviewReason(project, publish.status, null);
    }
    let tmp17 = tmp16;
    if (tmp17) {
      if (!preparingPublish) {
        preparingPublish = "publishing" === state;
      }
      tmp17 = preparingPublish;
    }
    if (tmp17) {
      const intl2 = tmp3(1114).intl;
      text = intl2.string(tmp(4499).ygxMYI);
    }
    const BaseTextButton = tmp3(5941).BaseTextButton;
    if (tmp17) {
      str6 = "primary";
    } else {
      str6 = "secondary";
    }
    let tmp18Result;
    if (tmp17) {
      const ActivityIndicator = tmp3(6868).ActivityIndicator;
      let str7 = 19.2;
      const tmp3Result2 = project(1383);
      if (tmp3Result2.isIOS()) {
        str7 = "small";
      }
      const obj8 = { size: str7, color, style: items1 };
      items1 = [tmp12, tmp10.spinner];
      tmp18Result = tmp18(ActivityIndicator, obj8);
    }
    let tmp20;
    if (tmp16) {
      if (!tmp17) {
        tmp20 = onLayout;
      }
    }
    let fn;
    if (!tmp17) {
      fn = () => closure_1("header");
    }
    let tmp21 = !tmp17;
    if (tmp21) {
      const disabled = publish.disabled || "opening" === publishReviewStatus;
      tmp21 = disabled;
    }
    let str9 = "auto";
    if (tmp17) {
      str9 = "no-hide-descendants";
    }
    if (hint == null) {
      hint = stringResult;
    }
    const tmp18Result3 = <BaseTextButton size="sm" variant={str6} pillStyle={tmp10.pill} text={text} icon={tmp18Result} onLayout={tmp20} shrink onPress={fn} loading={!tmp17 && (conjurePublishStarting || "publishing" === state) && !publish.showsProgress} disabled={tmp21} accessible={!tmp17} importantForAccessibility={str9} accessibilityHint={hint} />;
    let tmp18Result4 = tmp18Result3;
    if (tmp17) {
      const obj9 = { style: tmp10.adding, accessible: true, accessibilityRole: "button", accessibilityLabel: text, accessibilityState: { busy: true, disabled: true }, pointerEvents: "none", children: tmp18Result3 };
      tmp18Result4 = tmp18(View, obj9);
    }
    return tmp18Result4;
  }
};
