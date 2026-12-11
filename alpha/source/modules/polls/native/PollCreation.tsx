// Module ID: 13184
// Function ID: 13185
// Name: PollCreation
// Dependencies: [19, 17, 8453, 21, 5242, 575, 1381, 5688, 1113, 6969, 1188, 13185, 5762, 13186, 5671, 13187, 2125, 6856, 5827, 5769, 1266, 7352, 13183, 5953, 11474, 5251, 13188, 13193, 6890, 8449, 5684, 13194, 7914, 6941, 10060, 10036, 10038, 13195, 8247, 13197, 6855, 2]
// Exports: default

// Module 13184 (PollCreation)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5251 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import useAlertStore from "useAlertStore" /* 5684 */;
import AlertModal2 from "AlertModal" /* 5688 */;
import Text_Text from "Text/Text" /* 5762 */;
import ChatInputUtils from "ChatInputUtils" /* 5827 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import TextInput_TextInput from "TextInput/TextInput" /* 6969 */;
import PollsUtils from "PollsUtils" /* 8449 */;
import ScheduledMessagesUtils from "ScheduledMessagesUtils" /* 10036 */;
import PollsIcon from "PollsIcon" /* 11474 */;
import PollCreationModalActionCreators from "PollCreationModalActionCreators" /* 13183 */;
import AssetRegistryDefault from "AssetRegistry" /* 13185 */;
import PollAnswerInputDefault from "PollAnswerInput" /* 13197 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import PollsConstants from "PollsConstants" /* 8453 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let dependencyMap, indexToRemove;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let tmp;
let unpackModuleId;
const ScheduledMessageTypes = tmp(10038);
function UnsavedChangesAlertModal(onConfirm) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let obj2;
  onConfirm = onConfirm.onConfirm;
  const obj = { title: intl.string(intl7.t.HMrgcp), content: intl2.string(intl7.t["Wxa/j8"]), actions: unpackModuleId(authStore, obj2) };
  const AlertModal = AlertModal2.AlertModal;
  intl = intl7.intl;
  intl2 = intl7.intl;
  obj2 = { children: items };
  const obj3 = { text: intl3.string(intl7.t.TzJA4g), onPress: onConfirm };
  const AlertActionButton = AlertModal2.AlertActionButton;
  intl3 = intl7.intl;
  items = [React4(AlertActionButton, obj3, "confirm"), ];
  const obj4 = { variant: "secondary", text: intl4.string(intl7.t["2BR5R2"]) };
  const AlertActionButton2 = AlertModal2.AlertActionButton;
  intl4 = intl7.intl;
  items[1] = React4(AlertActionButton2, obj4, "back");
  return React4(AlertModal, obj);
}
function PollQuestionInput(error) {
  let formatToPlainStringResult;
  let intl;
  let intl3;
  let onChange;
  let onSubmitEditing;
  let ref;
  let str;
  error = error.error;
  let tmp = null != error;
  ({ onChange, onSubmitEditing, ref } = error);
  if (tmp) {
    tmp = error.length > 0;
  }
  const obj = { ref, textAlignVertical: "center", label: intl.string(intl7.t.WBiKnI), accessibilityHint: formatToPlainStringResult, placeholder: intl3.string(intl7.t["/uQqJW"]), onChange, clearable: true, status: str, errorMessage: error, maxLength: metroImportDefault, returnKeyType: "next", submitBehavior: "submit", onSubmitEditing, textContentType: "none", autoFocus: true, autoCorrect: true };
  const TextInput = TextInput_TextInput.TextInput;
  intl = intl7.intl;
  formatToPlainStringResult = undefined;
  const tmp2 = React4;
  if (tmp) {
    const intl2 = tmp3(1113).intl;
    const obj2 = { errorMessage: error };
    formatToPlainStringResult = intl2.formatToPlainString(tmp3(1113).t.jnq5Ho, obj2);
  }
  intl3 = tmp3(1113).intl;
  str = "default";
  if (tmp) {
    str = "error";
  }
  return tmp2(TextInput, obj);
}
function AddAnswerButton(onPress) {
  let intl;
  let intl2;
  let items;
  onPress = onPress.onPress;
  const tmp = closure_12();
  const addAnswerButtonDefault = tmp.addAnswerButtonDefault;
  const obj = { source: AssetRegistryDefault, size: native.Icon.Sizes.LARGE, color: tmp.addAnswerIcon.color };
  const Icon = native.Icon;
  const obj2 = { onPress, style: addAnswerButtonDefault, accessibilityRole: "button", accessibilityLabel: intl.string(intl7.t.B2Uvme), children: items };
  const tmp2 = React4(Icon, obj);
  intl = intl7.intl;
  items = [tmp2, ];
  const obj3 = { variant: "body-md/medium", color: "text-muted", children: intl2.string(intl7.t.B2Uvme) };
  const Text = Text_Text.Text;
  intl2 = intl7.intl;
  items[1] = React4(Text, obj3);
  return unpackModuleId(React3, obj2);
}
function PollDurationSelectionRow(selectedDuration) {
  let intl;
  let intl2;
  let intl3;
  selectedDuration = selectedDuration.selectedDuration;
  const onChange = selectedDuration.onChange;
  const tmp = onChange(13186)()[selectedDuration];
  let obj = {
    label: intl.string(selectedDuration(1113).t.bGHzxb),
    accessibilityLabel: "" + intl2.string(selectedDuration(1113).t.bGHzxb) + " " + tmp,
    accessibilityHint: intl3.string(selectedDuration(1113).t.A4PJ1o),
    onPress: function handlePollDurationPress() {
      const obj = ChatInputUtils;
      obj.dismissKeyboard();
      const obj2 = ActionSheetActionCreatorsDefault;
      const obj3 = { selectedDuration, onChange };
      obj2.openLazy(asyncRequire(13187, dependencyMap.paths), metroImportAll, obj3);
    },
    trailing: closure_9(selectedDuration(5762).Text, { variant: "body-md/normal", color: "text-muted", children: tmp }),
    arrow: true
  };
  const TableRow = selectedDuration(6856).TableRow;
  intl = selectedDuration(1113).intl;
  intl2 = selectedDuration(1113).intl;
  intl3 = selectedDuration(1113).intl;
  return closure_9(TableRow, obj);
}
({ TouchableOpacity: closure_4, View: hasOwnProperty, ScrollView: metroRequire } = react_native);
({ MAX_POLL_QUESTION_LENGTH: metroImportDefault, POLL_CREATION_DURATION_ACTION_SHEET_KEY: metroImportAll } = PollsConstants);
({ jsx: c9, Fragment: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { viewPadding: { paddingHorizontal: 18 }, scrollContainer: { paddingVertical: 20, gap: 16 }, safeAreaContainer: obj2, header: { flexDirection: "row", paddingHorizontal: 18, paddingVertical: 10 }, actionButton: { flex: 0, justifyContent: "flex-start", minWidth: 48, paddingHorizontal: 0, marginHorizontal: 0 }, postButton: { justifyContent: "flex-end" }, title: { textAlign: "center", flexGrow: 1 }, label: { fontSize: 14 }, answerInputsContainer: { marginVertical: 20, rowGap: 16 }, addAnswerButtonDefault: obj3, addAnswerIcon: obj4, pollConfigSection: obj5 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, flex: 1 };
createStyles = createStyles.createStyles;
let num = 8;
if (PlatformUtils.isAndroid()) {
  num = 10;
}
obj3 = { paddingVertical: num, paddingLeft: 14, marginRight: 36, display: "flex", flexDirection: "row", gap: 16, alignItems: "center", justifyContent: "flex-start", backgroundColor: nativeDefault.colors.MESSAGE_BACKGROUND_HOVER, borderRadius: nativeDefault.modules.mobile.INPUT_FIELD_RADIUS_LG };
obj4 = { color: nativeDefault.colors.TEXT_MUTED };
obj5 = { borderTopWidth: 1, borderColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_HOVER };
let closure_12 = createStyles(obj);
const result = size.fileFinishedImporting("modules/polls/native/PollCreation.tsx");

export default function PollCreation(channel) {
  let CalendarPlusIcon;
  let TEXT_BRAND;
  let _undefined;
  let allowMultiSelect;
  let c11;
  let c12;
  let c14;
  let c4;
  let c6;
  let c7;
  let c8;
  let c9;
  let canAddMoreAnswers;
  let canRemoveAnswer;
  let closure_2;
  let createPollError;
  let duration;
  let fieldErrors;
  let handleAddAnswer;
  let handleQuestionChange;
  let handleSubmitPoll;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items2;
  let items3;
  let items4;
  let items6;
  let items7;
  let items8;
  let obj18;
  let onAnswerEmojiSelect;
  let onAnswerTextChange;
  let onRemoveAnswer;
  let onRemoveAnswerImage;
  let onSelect;
  let question;
  let scheduledTimestamp;
  let setDuration;
  let shouldFocusOnInvalidField;
  let submitting;
  let tmp16;
  channel = channel.channel;
  const onCancel = channel.onCancel;
  dependencyMap = undefined;
  let answers;
  c4 = undefined;
  allowMultiSelect = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  handleAddAnswer = undefined;
  c11 = undefined;
  c12 = undefined;
  scheduledTimestamp = undefined;
  c14 = undefined;
  fieldErrors = undefined;
  shouldFocusOnInvalidField = undefined;
  function handleCancelClose() {
    closure_18();
    const obj = PollCreationModalActionCreators;
    obj.closeCreatePollModal();
    const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
    const announce = AccessibilityAnnouncer.announce;
    const intl = intl7.intl;
    announce(intl.string(intl7.t["+G3oRq"]));
  }
  let tmp = onCancel;
  let tmp2 = dependencyMap;
  let obj = { type: channel(1266).ImpressionTypes.VIEW, name: channel(1266).ImpressionNames.POLL_EDITOR_VIEWED };
  let tmp4 = channel;
  const tmp3 = onCancel(5769);
  tmp3(obj);
  const items = [onCancel];
  const effect = answers.useEffect(() => {
    let ref;
    return () => {
      if (!ref.current) {
        if (onCancel != null) {
          tmp();
        }
      }
    };
  }, items);
  const tmp7 = c12();
  const insets = onCancel(7352)({ includeKeyboardHeight: true }).insets;
  dependencyMap = answers.useRef(false);
  const callback = answers.useCallback((arg0) => {
    let intl;
    closure_2.current = true;
    const obj = PollCreationModalActionCreators;
    obj.closeCreatePollModal();
    if (null == arg0) {
      const obj2 = { text: intl.string(intl7.t.OPsckI), icon: PollsIcon.PollsIcon };
      const open = ToastActionCreatorsDefault.open;
      ToastActionCreatorsDefault;
      intl = tmp(1113).intl;
      open("POLL_CREATED_SUCCESS", obj2);
    }
  }, []);
  const callback1 = answers.useCallback((indexToRemove) => {
    indexToRemove = indexToRemove.indexToRemove;
    const AccessibilityAnnouncer = channel(closure_2[25]).AccessibilityAnnouncer;
    const announce = AccessibilityAnnouncer.announce;
    const intl = channel(closure_2[8]).intl;
    const obj = { number: indexToRemove + 1 };
    announce(intl.formatToPlainString(channel(closure_2[8]).t.BByGU4, obj));
  }, []);
  const tmp10 = onCancel(13188)(channel, callback, callback1);
  answers = tmp10.answers;
  ({ question: c4, allowMultiSelect } = tmp10);
  ({ setAllowMultiSelect: c6, canAddMoreAnswers, canRemoveMoreAnswers: c7, handleAnswerTextChange: c8, handleEmojiSelect: c9, handleAddAnswer } = tmp10);
  ({ handleRemoveAnswer: c11, handleRemoveAnswerImage: c12, scheduledTimestamp } = tmp10);
  ({ setScheduledTimestamp: c14, fieldErrors } = tmp10);
  ({ createPollError, submitting, shouldFocusOnInvalidField } = tmp10);
  const setShouldFocusOnInvalidField = tmp10.setShouldFocusOnInvalidField;
  ({ handleQuestionChange, handleSubmitPoll, duration, setDuration } = tmp10);
  let obj2 = channel(13193);
  let closure_18 = obj2.useTrackPollCreationEvents(answers, allowMultiSelect).trackPollCreationCancelled;
  const obj3 = channel(6890);
  obj3.useNavigatorBackPressHandler(() => {
    let flag;
    const obj = PollsUtils;
    if (obj.isPollCreationEmpty(c4, answers)) {
      closure_18();
      const AccessibilityAnnouncer = tmp(5251).AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = tmp(1113).intl;
      announce(intl.string(intl7.t["+G3oRq"]));
      flag = false;
    } else {
      const obj2 = { onConfirm: handleCancelClose };
      const tmpResult = useAlertStore;
      tmpResult.openAlert("poll-creation-unsaved-changes", React4(UnsavedChangesAlertModal, obj2));
      flag = true;
    }
    return flag;
  });
  const obj4 = {
    onAddAnswer() {
      handleAddAnswer();
    }
  };
  const obj5 = onCancel(13194)(obj4);
  const items1 = [fieldErrors, obj5, setShouldFocusOnInvalidField, shouldFocusOnInvalidField];
  const effect1 = answers.useEffect(() => {
    const keys = Object.keys(fieldErrors);
    if (keys.length > 0) {
      const intl = intl7.intl;
      const obj = { numOfErrors: keys.length };
      const formatToPlainStringResult = intl.formatToPlainString(intl7.t.w8e4qF, obj);
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(formatToPlainStringResult);
      const tmp9 = shouldFocusOnInvalidField;
      if (tmp9) {
        obj5.focus(keys[0]);
        setShouldFocusOnInvalidField(false);
      }
    }
  }, items1);
  const obj6 = { style: items2, children: c11(tmp16, obj18) };
  items2 = [tmp7.safeAreaContainer, { paddingTop: insets.top, paddingBottom: insets.bottom }];
  const obj7 = { style: tmp7.header, children: items3 };
  const obj8 = {
    accessibilityLabel: intl.string(channel(1113).t["ETE/oC"]),
    onPress: function handleCancel() {
      const obj = PollsUtils;
      if (obj.isPollCreationEmpty(c4, answers)) {
        closure_18();
        const tmpResult = PollCreationModalActionCreators;
        tmpResult.closeCreatePollModal();
        const AccessibilityAnnouncer = tmp(5251).AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer.announce;
        const intl = tmp(1113).intl;
        announce(intl.string(intl7.t["+G3oRq"]));
      } else {
        const obj2 = { onConfirm: handleCancelClose };
        const tmpResult2 = useAlertStore;
        tmpResult2.openAlert("poll-creation-unsaved-changes", React4(UnsavedChangesAlertModal, obj2));
      }
    },
    source: onCancel(6941),
    style: tmp7.actionButton
  };
  const HeaderActionButton = channel(7914).HeaderActionButton;
  intl = channel(1113).intl;
  items3 = [c9(HeaderActionButton, obj8), , , ];
  const obj9 = { accessibilityRole: "header", variant: "heading-md/semibold", color: "mobile-text-heading-primary", style: tmp7.title, children: intl2.string(channel(1113).t.Flr51u) };
  const Text = channel(5762).Text;
  intl2 = channel(1113).intl;
  items3[1] = c9(Text, obj9);
  const obj10 = {
    accessibilityLabel: intl3.string(channel(1113).t.rlf0tb),
    style: tmp7.actionButton,
    disabled: submitting,
    icon: c9(CalendarPlusIcon, { color: TEXT_BRAND }),
    onPress() {
      let fn;
      const obj = { onSelect, currentTimestamp: scheduledTimestamp, onClear: fn, entryPoint: ScheduledMessageTypes.ScheduledMessageEntryPoint.POLL_CREATION, channelId: channel.id };
      fn = undefined;
      const pickScheduledMessageTime = ScheduledMessagesUtils.pickScheduledMessageTime;
      ScheduledMessagesUtils;
      if (null != scheduledTimestamp) {
        fn = () => onSelect(undefined);
      }
      return pickScheduledMessageTime(obj);
    }
  };
  const HeaderActionButton2 = channel(7914).HeaderActionButton;
  intl3 = channel(1113).intl;
  TEXT_BRAND = undefined;
  CalendarPlusIcon = channel(10060).CalendarPlusIcon;
  tmp16 = handleAddAnswer;
  if (null != scheduledTimestamp) {
    TEXT_BRAND = tmp(575).colors.TEXT_BRAND;
  }
  items3[2] = c9(HeaderActionButton2, obj10);
  const obj11 = { text: intl4.string(tmp4(1113).t.JOj8Zk), style: items4, disabled: submitting, onPress: handleSubmitPoll };
  const HeaderActionButton3 = tmp4(7914).HeaderActionButton;
  intl4 = tmp4(1113).intl;
  items4 = [, ];
  ({ actionButton: arr6[0], postButton: arr6[1] } = tmp7);
  items3[3] = c9(HeaderActionButton3, obj11);
  const items5 = [c11(allowMultiSelect, obj7), , ];
  let tmp13Result = null != createPollError;
  const obj12 = { style: tmp7.viewPadding, contentContainerStyle: tmp7.scrollContainer, keyboardShouldPersistTaps: "handled", children: items6 };
  const tmp18 = c6;
  if (tmp13Result) {
    let anyErrorMessage;
    let tmpResult = tmp(13195);
    if (createPollError != null) {
      anyErrorMessage = createPollError.getAnyErrorMessage();
    }
    const obj13 = { children: anyErrorMessage };
    tmp13Result = tmp13(tmpResult, obj13);
  }
  items6 = [tmp13Result, , ];
  const obj14 = { ref: obj5.refWithKey("question"), onChange: handleQuestionChange, onSubmitEditing: obj5.focusNext, error: question };
  question = undefined;
  const tmp22 = c14;
  if (fieldErrors != null) {
    question = fieldErrors.question;
  }
  items6[1] = c9(tmp22, obj14);
  const obj15 = { style: tmp7.answerInputsContainer, children: items7 };
  const obj16 = { text: intl5.string(tmp4(1113).t.oMBfeS), color: "text-subtle", style: tmp7.label };
  const FormLabel = tmp4(8247).FormLabel;
  intl5 = tmp4(1113).intl;
  items7 = [
    c9(FormLabel, obj16),
    answers.map((localCreationAnswerId, index) => {
      let tmp4;
      const obj = { inputRef: obj5.refWithKey("answer-" + localCreationAnswerId.localCreationAnswerId), answer: localCreationAnswerId, index, channelId: channel.id, onSubmitEditing: obj5.focusNext, onAnswerTextChange, onAnswerEmojiSelect, onRemoveAnswer, onRemoveAnswerImage, canRemoveAnswer, error: tmp4 };
      tmp4 = undefined;
      const tmp = React4;
      const tmp2 = PollAnswerInputDefault;
      if (fieldErrors != null) {
        const _HermesInternal = HermesInternal;
        tmp4 = tmp3["answer-" + localCreationAnswerId.localCreationAnswerId];
      }
      return tmp(tmp2, obj, localCreationAnswerId.localCreationAnswerId);
    }),

  ];
  if (canAddMoreAnswers) {
    const obj17 = { onPress: handleAddAnswer };
    canAddMoreAnswers = tmp13(fieldErrors, obj17);
  }
  obj18 = { children: items5 };
  items7[2] = canAddMoreAnswers;
  items6[2] = c11(allowMultiSelect, obj15);
  items5[1] = c11(tmp18, obj12);
  const obj19 = { style: tmp7.pollConfigSection, children: items8 };
  items8 = [c9(shouldFocusOnInvalidField, { selectedDuration: duration, onChange: setDuration }), ];
  const obj20 = {
    label: intl6.string(tmp4(1113).t["Ux+iQU"]),
    checked: allowMultiSelect,
    onPress() {
      return _undefined(!allowMultiSelect);
    }
  };
  const TableCheckboxRow = tmp4(6855).TableCheckboxRow;
  intl6 = tmp4(1113).intl;
  items8[1] = c9(TableCheckboxRow, obj20);
  items5[2] = c11(allowMultiSelect, obj19);
  return c9(allowMultiSelect, obj6);
};
