// Module ID: 13078
// Function ID: 13079
// Name: ExplicitMediaSenderFalsePositiveActionSheet
// Dependencies: [19, 17, 8848, 6728, 21, 5398, 575, 563, 13079, 12575, 12576, 13076, 12577, 5834, 8853, 7113, 1114, 7021, 2]
// Exports: default

// Module 13078 (ExplicitMediaSenderFalsePositiveActionSheet)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import ExplicitMediaRedactionConstants from "ExplicitMediaRedactionConstants" /* 6728 */;
import ExplicitMediaFalsePositiveActionSheet2 from "ExplicitMediaFalsePositiveActionSheet" /* 12576 */;
import ExplicitMediaRedactionActionCreators from "ExplicitMediaRedactionActionCreators" /* 12577 */;
import ExplicitMediaFalsePositiveActionCreatorsDefault from "ExplicitMediaFalsePositiveActionCreators" /* 13076 */;
import react_mod from "react" /* 19 */;
import ExplicitMediaStore from "ExplicitMediaStore" /* 8848 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let obj2;
let react = react_mod;
const View = react_native.View;
let closure_6 = ExplicitMediaRedactionConstants.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_ACTION_SHEET_KEY;
const jsx = Fragment.jsx;
let obj = { selection: obj2 };
obj2 = { width: "100%", marginTop: nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/explicit_media_redaction/native/false_positive_reporting/ExplicitMediaSenderFalsePositiveActionSheet.tsx");

export default function ExplicitMediaObscuredFalsePositiveActionSheet(channelId) {
  let _undefined;
  let _undefined2;
  let attachments;
  let c2;
  let c3;
  let c4;
  let hasSelection;
  let intl;
  let needsSelection;
  channelId = channelId.channelId;
  const messageId = channelId.messageId;
  dependencyMap = undefined;
  react = undefined;
  c4 = undefined;
  let reportFalsePositive;
  let tmp2 = dependencyMap;
  const requiresSelection = channelId.requiresSelection;
  let obj = channelId(563);
  let items = [reportFalsePositive];
  const stateFromStores = obj.useStateFromStores(items, () => ExplicitMediaStore.getFpMessageInfo(messageId));
  const tmp4 = closure_8();
  let obj2 = channelId(13079);
  const senderFalsePositiveSelection = obj2.useSenderFalsePositiveSelection(stateFromStores.attachments, requiresSelection);
  ({ selectedIds: c2, setSelectedIds: c3, reported: c4, needsSelection, hasSelection } = senderFalsePositiveSelection);
  const obj3 = channelId(12575);
  const obj4 = {
    onSuccess() {
      const obj = ExplicitMediaFalsePositiveActionSheet2;
      obj.handleSuccess(closure_6);
      const obj2 = ExplicitMediaFalsePositiveActionCreatorsDefault;
      const result = obj2.disableFalsePositiveButton(channelId, messageId);
    },
    onError() {
      const obj = channelId(c2[10]);
      return obj.handleError();
    },
    report() {
      const obj = ExplicitMediaRedactionActionCreators;
      return obj.reportFailedSendFalsePositive(channelId, messageId, _undefined2.attachmentIds, _undefined2.filenames);
    }
  };
  const explicitMediaActions = obj3.useExplicitMediaActions(obj4);
  reportFalsePositive = explicitMediaActions.reportFalsePositive;
  const isReportFalsePositiveLoading = explicitMediaActions.isReportFalsePositiveLoading;
  if (stateFromStores.attachments.length <= 0) {
    const obj5 = messageId(5834);
    obj5.hideActionSheet();
  }
  const items1 = [reportFalsePositive];
  const callback = react.useCallback(() => {
    reportFalsePositive();
  }, items1);
  const ExplicitMediaFalsePositiveActionSheet = tmp(12576).ExplicitMediaFalsePositiveActionSheet;
  if (needsSelection) {
    const obj7 = { style: tmp4.selection, children: null };
    ({
      title: intl.string(channelId(1114).t.hP4wbN),
      hasIcons: false,
      children: attachments.map((filename) => {
          let closure_0 = filename;
          const TableCheckboxRow = channelId(c2[17]).TableCheckboxRow;
          return <TableCheckboxRow key={arg0.id} label={arg0.filename} checked={c2.includes(arg0.id)} disabled={isReportFalsePositiveLoading} onPress={function onPress(arg0) {
            const id = arg0;
            return closure_1_3((arr) => {
              let found;
              const tmp2 = id;
              if (tmp2) {
                const items = [];
                items[HermesBuiltin.arraySpread(items, arr, 0)] = id.id;
                found = items;
              } else {
                found = arr.filter((item) => item !== id.id);
              }
              return found;
            });
          }} />;
        })
    });
    const TableRowGroup = tmp(7113).TableRowGroup;
    intl = tmp(1114).intl;
    attachments = stateFromStores.attachments;
    needsSelection = tmp10(c4, obj7);
  }
  return <ExplicitMediaFalsePositiveActionSheet channelId={channelId} messageId={messageId} isReportFalsePositiveLoading={isReportFalsePositiveLoading} isConfirmDisabled={!hasSelection} onConfirmPress={callback} analyticsContext={channelId(8853).TrackMediaRedactionContext.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_FLOW}>{needsSelection}</ExplicitMediaFalsePositiveActionSheet>;
};
