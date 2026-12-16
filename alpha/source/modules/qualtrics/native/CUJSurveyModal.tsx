// Module ID: 18901
// Function ID: 18902
// Name: CUJSurveyModal
// Dependencies: [19, 17, 8099, 21, 5310, 18899, 18897, 1114, 2364, 5845, 7525, 18898, 5878, 504, 18021, 7439, 6955, 12294, 2]
// Exports: default

// Module 18901 (CUJSurveyModal)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import intl5 from "intl" /* 1114 */;
import _modDef2364 from "module_2364" /* 2364 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import NavigatorHeader from "NavigatorHeader" /* 6955 */;
import react from "react" /* 19 */;
import SurveyStore from "SurveyStore" /* 8099 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

function CUJSurveyScreen(saveRatingOnCloseRef) {
  let intl2;
  let intl3;
  let intl4;
  let isTextStep;
  let obj16;
  let onClose;
  let submission;
  let template;
  let tmp8Result;
  ({ template, onClose } = saveRatingOnCloseRef);
  saveRatingOnCloseRef = saveRatingOnCloseRef.saveRatingOnCloseRef;
  let iter;
  let closure_4;
  const surveyId = saveRatingOnCloseRef.surveyId;
  let tmp = closure_8();
  let obj = onClose(iter[5]);
  iter = obj.useCUJSurveyCardController(surveyId, template);
  const choices = template.choices;
  ({ isTextStep, submission } = iter);
  const effect = choices.useEffect(() => {
    saveRatingOnCloseRef.current = iter.saveRatingOnClose;
  });
  let sum = null;
  const obj2 = choices;
  if (null != iter.rating) {
    sum = choices.findIndex((id) => id.id === iter.rating) + 1;
  }
  closure_4 = tmp6;
  items = [tmp6, onClose];
  const effect1 = obj2.useEffect(() => {
    const tmp = closure_4;
    if (tmp) {
      onClose();
    }
  }, items);
  let tmp11;
  saveRatingOnCloseRef(iter[6]);
  if ("complete" !== submission) {
    let num2 = 1;
    if (isTextStep) {
      num2 = 2;
    }
    tmp11 = num2;
  }
  let intl = tmp2(tmp3[7]).intl;
  const Button = tmp2(tmp3[9]).Button;
  if (isTextStep) {
    const obj5 = { text: intl3.string(onClose(iter[7]).t.geKm7t), loading: "submitting" === submission, onPress: iter.submit };
    intl3 = tmp2(tmp3[7]).intl;
  } else {
    ({ text: intl2.string(onClose(iter[7]).t.PDTjLN), disabled: !iter.canGoNext, onPress: iter.next });
    intl2 = tmp2(tmp3[7]).intl;
  }
  if (isTextStep) {
    const obj7 = { label: template.text.QuestionText, placeholder: intl4.string(saveRatingOnCloseRef(iter[8])["zt+NnY"]), value: null, onChange: null, maxLength: 500, disabled: "idle" !== submission, autoFocus: true };
    const TextArea = tmp2(tmp3[10]).TextArea;
    intl4 = tmp2(tmp3[7]).intl;
    ({ text: obj9.value, setText: obj9.onChange } = iter);
    tmp8Result = tmp8(TextArea, obj7);
  } else {
    const obj8 = {
      value: sum,
      onChange(arg0) {
          return iter.setRating(choices[arg0 - 1].id);
        },
      label: template.rating.QuestionText,
      endpointLabels: obj16,
      getScoreLabel(number) {
          const intl = intl5.intl;
          const obj = { number, label: choices[number - 1].label };
          return intl.formatToPlainString(_modDef2364.F7VzXA, obj);
        },
      scoreRows: items
    };
    obj16 = { low: choices[0].label, high: choices[choices.length - 1].label };
    tmp8Result = tmp8(tmp9(tmp3[11]), obj8);
  }
  return <tmp10 question={tmp11} thanksBody={intl.string(saveRatingOnCloseRef(iter[8]).ZQGwuV)} onClose={onClose} footer={null}>{tmp8Result}</tmp10>;
}
const View = react_native.View;
const jsx = Fragment.jsx;
let items = [[1, 2, 3, 4, 5]];
let closure_8 = createStyles.createStyles({ action: { flex: 1 } });
const result = size.fileFinishedImporting("modules/qualtrics/native/CUJSurveyModal.tsx");

export default function CUJSurveyModal(surveyId) {
  surveyId = surveyId.surveyId;
  const surveyKey = surveyId.surveyKey;
  const template = surveyId.template;
  const modalKey = surveyId.modalKey;
  let closure_4 = modalKey.useRef(() => {

  });
  items = [modalKey];
  const callback = modalKey.useCallback(() => {
    const obj = ModalActionCreatorsDefault;
    return obj.popWithKey(modalKey);
  }, items);
  let obj = surveyId(template[13]);
  const items1 = [callback];
  const stateFromStores = obj.useStateFromStores(items1, () => {
    const currentSurvey = SurveyStore.getCurrentSurvey();
    let key;
    if (currentSurvey != null) {
      key = currentSurvey.key;
    }
    return key === surveyKey;
  });
  let closure_7 = modalKey.useRef(stateFromStores);
  const items2 = [stateFromStores, callback];
  const effect = modalKey.useEffect(() => {
    closure_7.current = stateFromStores;
    if (!stateFromStores) {
      callback();
    }
  }, items2);
  const items3 = [surveyKey];
  const effect1 = modalKey.useEffect(() => {
    let ref;
    let ref2;
    return () => {
      ref.current();
      if (ref2.current) {
        const obj = surveyId(template[14]);
        obj.surveyHide(surveyKey, true);
      }
    };
  }, items3);
  let obj2 = surveyId(template[15]);
  const items4 = [surveyId, template, callback];
  const screens = obj2.useNavigatorScreens(() => {
    let obj2;
    let obj3;
    let onClose;
    let saveRatingOnCloseRef;
    let obj = { survey: obj2 };
    obj2 = {
      headerLeft() {
        return null;
      },
      headerRight: obj3.getHeaderCloseButton(callback),
      headerTitle() {
        let intl;
        const obj = { title: intl.string(surveyKey(template[8]).BgGN7g) };
        const SurveyModalHeader = surveyId(template[6]).SurveyModalHeader;
        intl = surveyId(template[7]).intl;
        return stateFromStores(SurveyModalHeader, obj);
      },
      render() {
        const obj = { surveyId, template, onClose, saveRatingOnCloseRef };
        return stateFromStores(CUJSurveyScreen, obj);
      }
    };
    obj3 = NavigatorHeader;
    return obj;
  }, items4);
  return stateFromStores(surveyId(template[17]).Modal, { screens, initialRouteName: "survey" });
};
