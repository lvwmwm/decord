// Module ID: 18676
// Function ID: 18677
// Name: NPSSurveyModal
// Dependencies: [32, 19, 17, 7980, 1071, 7614, 21, 5204, 575, 6845, 1113, 2199, 17751, 7313, 5718, 7596, 5725, 5739, 18677, 7415, 5724, 504, 5772, 1258, 17817, 7329, 12089, 2]
// Exports: default

// Module 18676 (NPSSurveyModal)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl11 from "intl" /* 1113 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import _modDef2199 from "module_2199" /* 2199 */;
import react_native from "react-native" /* 5718 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import NavigatorHeader2 from "NavigatorHeader" /* 6845 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7614 */;
import ClipboardCheckIcon2 from "ClipboardCheckIcon" /* 17751 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import SurveyStore from "SurveyStore" /* 7980 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size_mod from "module_2" /* 2 */;

let closure_12;
let hasOwnProperty;
let map1;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
function SurveyHeader() {
  let ClipboardCheckIcon;
  let intl;
  let obj2;
  let obj3;
  const obj = { title: intl.string(_modDef2199["8I9sPr"]), icon: unpackModuleId(metroImportDefault, obj2) };
  const tmp = closure_14();
  const NavigatorHeader = NavigatorHeader2.NavigatorHeader;
  intl = intl11.intl;
  obj2 = { style: tmp.headerIcon, children: unpackModuleId(ClipboardCheckIcon, obj3) };
  obj3 = { size: "sm", color: nativeDefault.colors.ICON_DEFAULT };
  ClipboardCheckIcon = ClipboardCheckIcon2.ClipboardCheckIcon;
  return unpackModuleId(NavigatorHeader, obj);
}
function SurveyScreen(step) {
  let Button2;
  let Button3;
  let Stack;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items5;
  let items6;
  let obj11;
  let obj13;
  let obj17;
  let obj19;
  let obj21;
  let obj3;
  let onClose;
  let onNext;
  let onReasonChange;
  let onScoreChange;
  let reason;
  let score;
  let tmp11;
  let tmp16;
  let tmp17;
  step = step.step;
  ({ score, reason } = step);
  ({ onNext, onFinish: dependencyMap } = step);
  ({ onScoreChange, onReasonChange, onClose } = step);
  const tmp3 = closure_14(reason(7313)().insets.bottom);
  const ref = react.useRef(null);
  const items = [step];
  const effect = react.useEffect(() => {
    if ("thanks" === step) {
      hasOwnProperty.dismiss();
      const obj2 = { ref };
      const obj = react_native;
      const result = obj.setAccessibilityFocus(obj2);
    }
  }, items);
  let obj = { style: tmp3.screen, children: items5 };
  let obj2 = { style: tmp3.scroll, contentContainerStyle: tmp3.scrollContent, keyboardShouldPersistTaps: "handled", children: closure_11(closure_7, obj3) };
  const items1 = [tmp3.content, ];
  let thanks = tmp10;
  const tmp9 = closure_6;
  if ("thanks" === step) {
    thanks = tmp3.thanks;
  }
  items1[1] = thanks;
  const obj4 = { children: null };
  const obj5 = { style: null, children: null };
  obj3 = { style: items1, children: closure_13(tmp11, tmp17) };
  tmp11 = closure_12;
  if ("thanks" === step) {
    obj5.style = tmp3.successIcon;
    const obj6 = { size: "md", color: reason(575).colors.ICON_FEEDBACK_POSITIVE };
    const CheckmarkSmallIcon = step(7596).CheckmarkSmallIcon;
    obj5.children = closure_11(CheckmarkSmallIcon, obj6);
    const items2 = [closure_11(closure_7, obj5), , , ];
    const obj7 = { ref, variant: "heading-lg/semibold", children: intl6.string(step(1113).t.kZbFIO) };
    const Heading = step(5725).Heading;
    intl6 = step(1113).intl;
    items2[1] = closure_11(Heading, obj7);
    const obj8 = { variant: "body-md/normal", color: "text-subtle", style: tmp3.thanksBody, children: intl7.string(reason(2199)["4xWajj"]) };
    const Text2 = step(5725).Text;
    intl7 = step(1113).intl;
    items2[2] = closure_11(Text2, obj8);
    const obj9 = { text: intl8.string(step(1113).t.cpT0Cq), variant: "secondary", onPress: onClose };
    const Button = step(5739).Button;
    intl8 = step(1113).intl;
    items2[3] = closure_11(Button, obj9);
    obj4.children = items2;
    tmp16 = step;
    tmp17 = obj4;
  } else {
    let tmp8Result;
    obj5.style = tmp3.progress;
    const Text = step(5725).Text;
    let intl = step(1113).intl;
    const format = intl.format;
    let num = 2;
    const oVt9CC = tmp(2199).oVt9CC;
    if ("score" === step) {
      num = 1;
    }
    const obj10 = { variant: "body-sm/medium", color: "text-subtle", children: format(oVt9CC, obj11) };
    obj11 = { step: num };
    const items3 = [closure_11(Text, obj10), ];
    const obj12 = { style: tmp3.track, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: closure_11(closure_7, obj13) };
    obj13 = { style: "score" === step ? tmp3.first : tmp3.second };
    items3[1] = closure_11(closure_7, obj12);
    obj5.children = items3;
    const items4 = [closure_13(closure_7, obj5), ];
    if ("score" === step) {
      const obj14 = {
        value: score,
        onChange: onScoreChange,
        label: intl4.string(reason(2199).hgrowF),
        scaleDescription: intl5.string(reason(2199)["8h0pcW"]),
        getScoreLabel(score) {
              const intl = step(dependencyMap[10]).intl;
              const obj = { score };
              return intl.formatToPlainString(reason(dependencyMap[11]).BcGrrr, obj);
            }
      };
      const tmpResult = reason(18677);
      intl4 = tmp12(1113).intl;
      intl5 = tmp12(1113).intl;
      tmp8Result = tmp8(tmpResult, obj14);
    } else {
      const obj15 = { label: intl2.string(reason(2199).nUuUpI), description: intl3.string(reason(2199).oQE6BC), value: reason, onChange: onReasonChange, maxLength: 500, autoFocus: true };
      const TextArea = tmp12(7415).TextArea;
      intl2 = tmp12(1113).intl;
      intl3 = tmp12(1113).intl;
      tmp8Result = tmp8(TextArea, obj15);
    }
    items4[1] = tmp8Result;
    obj4.children = items4;
    tmp16 = tmp12;
    tmp17 = obj4;
  }
  items5 = [closure_11(tmp9, obj2), ];
  let tmp8Result4 = null;
  if ("thanks" !== step) {
    const obj16 = { style: tmp3.footer, children: closure_13(Stack, obj17) };
    obj17 = { direction: "horizontal", spacing: reason(575).space.PX_8, style: tmp3.actions, children: items6 };
    Stack = tmp16(5724).Stack;
    let tmp8Result3 = null;
    if ("reason" === step) {
      const obj18 = { style: tmp3.action, children: closure_11(Button2, obj19) };
      obj19 = {
        text: intl9.string(tmp16(1113).t["5Wxrcd"]),
        variant: "secondary",
        onPress() {
              return dependencyMap("");
            }
      };
      Button2 = tmp16(5739).Button;
      intl9 = tmp16(1113).intl;
      tmp8Result3 = tmp8(tmp7, obj18);
    }
    items6 = [tmp8Result3, ];
    const obj20 = { style: tmp3.action, children: closure_11(Button3, obj21) };
    Button3 = tmp16(5739).Button;
    const intl10 = tmp16(1113).intl;
    const string = intl10.string;
    const t = tmp16(1113).t;
    obj21 = { text: string("score" === step ? t.PDTjLN : t.geKm7t), disabled: null == score, onPress: onNext };
    if ("score" !== step) {
      onNext = () => dependencyMap(reason);
    }
    items6[1] = closure_11(closure_7, obj20);
    tmp8Result4 = tmp8(tmp7, obj16);
  }
  items5[1] = tmp8Result4;
  return closure_13(closure_7, obj);
}
let react = react_mod;
({ Keyboard: hasOwnProperty, ScrollView: metroRequire, View: metroImportDefault } = react_native2);
const AnalyticEvents = Constants.AnalyticEvents;
const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
({ jsx: unpackModuleId, Fragment: closure_12, jsxs: map1 } = Fragment);
let closure_14 = createStyles.createStyles(() => {
  let items;
  let obj9;
  let size1;
  let num = arg0;
  if (arg0 === undefined) {
    num = 0;
  }
  const obj = { screen: { flex: 1, paddingBottom: num }, scroll: { flex: 1 }, scrollContent: { flexGrow: 1, padding: nativeDefault.space.PX_16 }, content: { width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center", gap: nativeDefault.space.PX_16 }, progress: { gap: nativeDefault.space.PX_8 }, track: { height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, overflow: "hidden" }, first: size, second: size1, footer: { paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_MUTED }, actions: { width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center" }, action: { flex: 1 }, thanks: { flex: 1, justifyContent: "center", gap: 0 }, successIcon: { alignSelf: "flex-start", padding: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE, marginBottom: nativeDefault.space.PX_16 }, thanksBody: { marginTop: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_24 }, headerIcon: obj9 };
  ({ flexGrow: 1, padding: nativeDefault.space.PX_16 });
  ({ width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center", gap: nativeDefault.space.PX_16 });
  ({ gap: nativeDefault.space.PX_8 });
  ({ height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, overflow: "hidden" });
  size = { height: "100%", width: "50%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  size1 = { height: "100%", width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_MUTED });
  ({ alignSelf: "flex-start", padding: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE, marginBottom: nativeDefault.space.PX_16 });
  ({ marginTop: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_24 });
  obj9 = { marginEnd: nativeDefault.space.PX_8, transform: items };
  items = [{ translateY: -nativeDefault.space.PX_4 / 2 }];
  ({ translateY: -nativeDefault.space.PX_4 / 2 });
  return obj;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/qualtrics/native/NPSSurveyModal.tsx");

export default function NPSSurveyModal(surveyId) {
  let closure_4;
  surveyId = surveyId.surveyId;
  const surveyKey = surveyId.surveyKey;
  const responseId = surveyId.responseId;
  let first;
  react = undefined;
  let tmp = first(react.useState("score"), 2);
  first = tmp[0];
  react = tmp[1];
  const tmp3 = first(react.useState(null), 2);
  const first1 = tmp3[0];
  let closure_6 = tmp3[1];
  const tmp5 = first(react.useState(""), 2);
  const first2 = tmp5[0];
  let closure_8 = tmp5[1];
  let obj = surveyId(responseId[21]);
  const items = [closure_8];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const currentSurvey = SurveyStore.getCurrentSurvey();
    let key;
    if (currentSurvey != null) {
      key = currentSurvey.key;
    }
    return key === surveyKey;
  });
  let closure_10 = react.useRef({ score: first1, finished: false, isSurveyCurrent: stateFromStores });
  const items1 = [first1, first, stateFromStores];
  const effect = react.useEffect(() => {
    const obj = { score: first1, finished: "thanks" === first, isSurveyCurrent: stateFromStores };
    closure_10.current = obj;
  }, items1);
  const items2 = [responseId];
  const callback = react.useCallback(() => {
    const obj = ModalActionCreatorsDefault;
    return obj.popWithKey(responseId);
  }, items2);
  const items3 = [stateFromStores, first, callback];
  const effect1 = react.useEffect(() => {
    const tmp = stateFromStores || "thanks" === first;
    if (!tmp) {
      callback();
    }
  }, items3);
  const items4 = [surveyId, surveyKey, responseId];
  const effect2 = react.useEffect(() => {
    let ref;
    let response_id;
    let survey_id;
    return () => {
      const current = ref.current;
      const score = current.score;
      if (current.isSurveyCurrent) {
        if (!current.finished) {
          const obj = { survey_id, response_id, action_type: "dismissed", score, has_text: false };
          const track = surveyKey(responseId[23]).track;
          const SENTIMENT_SURVEY_ACTIONED = stateFromStores.SENTIMENT_SURVEY_ACTIONED;
          surveyKey(responseId[23]);
          track(SENTIMENT_SURVEY_ACTIONED, obj);
        }
        const obj2 = surveyId(responseId[24]);
        obj2.surveyHide(closure_1_1, true);
      }
    };
  }, items4);
  const items5 = [surveyId, surveyKey, responseId, first1];
  const callback1 = react.useCallback((str) => {
    let tmp13;
    if (null != first1) {
      const currentSurvey = SurveyStore.getCurrentSurvey();
      let key;
      if (currentSurvey != null) {
        key = currentSurvey.key;
      }
      if (key === surveyKey) {
        const trimmed = str.trim();
        const obj = { survey_id: surveyId, response_id: responseId, action_type: "submitted", score: tmp, has_text: "" !== trimmed, free_text: tmp13 };
        tmp13 = undefined;
        const track = AnalyticsUtilsDefault.track;
        const SENTIMENT_SURVEY_ACTIONED = AnalyticEvents.SENTIMENT_SURVEY_ACTIONED;
        AnalyticsUtilsDefault;
        if ("" !== trimmed) {
          tmp13 = trimmed;
        }
        track(SENTIMENT_SURVEY_ACTIONED, obj);
        closure_4("thanks");
      }
    }
  }, items5);
  let obj2 = surveyId(responseId[25]);
  const items6 = [first, first1, first2, callback, callback1];
  const screens = obj2.useNavigatorScreens(() => {
    let obj2;
    let obj3;
    let onClose;
    let onFinish;
    let onReasonChange;
    let onScoreChange;
    let reason;
    let score;
    let step;
    let obj = { survey: obj2 };
    obj2 = {
      headerLeft() {
        return null;
      },
      headerRight: obj3.getHeaderCloseButton(callback),
      headerTitle() {
        return onClose(closure_1_15, {});
      },
      render() {
        const obj = {
          step,
          score,
          reason,
          onScoreChange,
          onReasonChange,
          onNext() {
            return closure_1_4("reason");
          },
          onFinish,
          onClose
        };
        return callback(SurveyScreen, obj);
      }
    };
    obj3 = NavigatorHeader2;
    return obj;
  }, items6);
  return callback(surveyId(responseId[26]).Modal, { screens, initialRouteName: "survey" });
};
