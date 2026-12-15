// Module ID: 18790
// Function ID: 18791
// Name: NPSSurveyModal
// Dependencies: [32, 19, 17, 8027, 1071, 21, 5244, 18791, 1113, 2199, 5776, 18792, 7455, 504, 5809, 1258, 17928, 7369, 6885, 12163, 2]
// Exports: default

// Module 18790 (NPSSurveyModal)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import _modDef2199 from "module_2199" /* 2199 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import NavigatorHeader from "NavigatorHeader" /* 6885 */;
import SurveyModalScreenDefault from "SurveyModalScreen" /* 18791 */;
import NumericRatingSelectorDefault from "NumericRatingSelector" /* 18792 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import SurveyStore from "SurveyStore" /* 8027 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

function SurveyScreen(arg0) {
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let onClose;
  let onNext;
  let onReasonChange;
  let onScoreChange;
  let reason;
  let score;
  let step;
  let tmp2Result;
  ({ step, score, reason } = arg0);
  ({ onNext, onFinish: importDefault } = arg0);
  ({ onScoreChange, onReasonChange, onClose } = arg0);
  let num = 1;
  const tmp = closure_9();
  SurveyModalScreenDefault;
  if ("score" !== step) {
    let num2;
    if ("reason" === step) {
      num2 = 2;
    }
    num = num2;
  }
  let intl = reason(1113).intl;
  const Button = reason(5776).Button;
  const intl2 = reason(1113).intl;
  const string = intl2.string;
  const t = reason(1113).t;
  ({ text: string("score" === step ? t.PDTjLN : t.geKm7t), disabled: null == score, onPress: onNext });
  if ("score" !== step) {
    onNext = () => importDefault(reason);
  }
  if ("score" === step) {
    const obj4 = {
      value: score,
      onChange: onScoreChange,
      label: intl5.string(_modDef2199.hgrowF),
      scaleDescription: intl6.string(_modDef2199["8h0pcW"]),
      getScoreLabel(score) {
          const intl = reason(dependencyMap[8]).intl;
          const obj = { score };
          return intl.formatToPlainString(_modDef2199.BcGrrr, obj);
        }
    };
    const tmp3Result = NumericRatingSelectorDefault;
    intl5 = tmp7(1113).intl;
    intl6 = tmp7(1113).intl;
    tmp2Result = tmp2(tmp3Result, obj4);
  } else {
    const obj5 = { label: intl3.string(_modDef2199.nUuUpI), description: intl4.string(_modDef2199.oQE6BC), value: reason, onChange: onReasonChange, maxLength: 500, autoFocus: true };
    const TextArea = tmp7(7455).TextArea;
    intl3 = tmp7(1113).intl;
    intl4 = tmp7(1113).intl;
    tmp2Result = tmp2(TextArea, obj5);
  }
  return <tmp5 question={num} thanksBody={intl.string(_modDef2199["4xWajj"])} onClose={onClose} footer={null}>{tmp2Result}</tmp5>;
}
let react = react_mod;
const View = react_native.View;
const AnalyticEvents = Constants.AnalyticEvents;
let jsx = Fragment.jsx;
let closure_9 = createStyles.createStyles({ action: { flex: 1 } });
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSSurveyModal.tsx");

export default function NPSSurveyModal(surveyId) {
  let closure_4;
  let closure_8;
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
  jsx = tmp5[1];
  let obj = surveyId(responseId[13]);
  const items = [closure_6];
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
          const track = surveyKey(responseId[15]).track;
          const SENTIMENT_SURVEY_ACTIONED = first2.SENTIMENT_SURVEY_ACTIONED;
          surveyKey(responseId[15]);
          track(SENTIMENT_SURVEY_ACTIONED, obj);
        }
        const obj2 = surveyId(responseId[16]);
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
  let obj2 = surveyId(responseId[17]);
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
        let intl;
        const obj = { title: intl.string(surveyKey(responseId[9])["8I9sPr"]) };
        const SurveyModalHeader = surveyId(responseId[7]).SurveyModalHeader;
        intl = surveyId(responseId[8]).intl;
        return onReasonChange(SurveyModalHeader, obj);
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
        return onReasonChange(closure_10, obj);
      }
    };
    obj3 = NavigatorHeader;
    return obj;
  }, items6);
  return jsx(surveyId(responseId[19]).Modal, { screens, initialRouteName: "survey" });
};
