// Module ID: 12482
// Function ID: 12483
// Name: AppealIngestionConfirmSubmission
// Dependencies: [19, 17, 8009, 21, 5188, 504, 12455, 1113, 12470, 12483, 7982, 5710, 5619, 12481, 2124, 572, 12473, 12478, 2]
// Exports: default

// Module 12482 (AppealIngestionConfirmSubmission)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import intl5 from "intl" /* 1113 */;
import SafetyHubUtils from "SafetyHubUtils" /* 7982 */;
import useSafetyHubClassifications from "useSafetyHubClassifications" /* 12455 */;
import AppealIngestionModal from "AppealIngestionModal" /* 12470 */;
import AppealIngestionPolicySummaryDefault from "AppealIngestionPolicySummary" /* 12478 */;
import AppealIngestionBreadcrumbsDefault from "AppealIngestionBreadcrumbs" /* 12483 */;
import react from "react" /* 19 */;
import SafetyHubStore from "SafetyHubStore" /* 8009 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let hasOwnProperty;
let metroRequire;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let closure_7 = createStyles.createStyles({ container: { flex: 1, paddingHorizontal: 16 }, detailsAction: { marginBottom: 16 } });
const result = size.fileFinishedImporting("modules/safety_hub/native/AppealIngestionConfirmSubmission.tsx");

export default function AppealIngestionConfirmSubmission(isDsaEligible) {
  let items4;
  let items5;
  let paths;
  let stringResult2;
  isDsaEligible = isDsaEligible.isDsaEligible;
  const tmp = closure_7();
  let obj = get_initialized;
  const items = [SafetyHubStore];
  const stateFromStores = obj.useStateFromStores(items, () => SafetyHubStore.getAppealClassificationId());
  let obj2 = useSafetyHubClassifications;
  const safetyHubClassification = obj2.useSafetyHubClassification(stateFromStores);
  let obj3 = get_initialized;
  const items1 = [SafetyHubStore];
  const stateFromStores1 = obj3.useStateFromStores(items1, () => SafetyHubStore.getAppealSignal());
  const items2 = [SafetyHubStore];
  const obj4 = get_initialized;
  const stateFromStores2 = obj4.useStateFromStores(items2, () => SafetyHubStore.getFreeTextAppealReason());
  const classification = safetyHubClassification.classification;
  let flagged_content;
  if (classification != null) {
    flagged_content = classification.flagged_content;
  }
  if (flagged_content == null) {
    flagged_content = [];
  }
  const intl = tmp2(1113).intl;
  const stringResult = intl.string(intl5.t["C5q+pW"]);
  const intl2 = tmp2(1113).intl;
  const stringResult1 = intl2.string(intl5.t["G2g/g5"]);
  const AppealIngestionModalScreen = tmp2(12470).AppealIngestionModalScreen;
  const items3 = [hasOwnProperty(AppealIngestionModal.AppealIngestionModalHeader, { headerText: stringResult, subHeaderText: stringResult1 }), ];
  const obj5 = { style: tmp.container, children: items5 };
  const obj6 = { reasons: items4.filter((item) => item.length > 0) };
  items4 = [, ];
  const tmp13 = AppealIngestionBreadcrumbsDefault;
  const tmp2Result = SafetyHubUtils;
  items4[0] = tmp2Result.getAppealSignalDisplayText(stateFromStores1);
  items4[1] = stateFromStores2;
  items5 = [hasOwnProperty(tmp13, obj6), , , ];
  const tmp11 = View;
  if (isDsaEligible) {
    const obj7 = {
      variant: "heading-sm/medium",
      color: "text-link",
      style: tmp.detailsAction,
      onPress() {
          let obj = require("ActionSheetActionCreators");
          let obj2 = {
            onSave(userInput) {
              const obj = closure_1_1(paths[15]);
              const obj2 = { type: "SAFETY_HUB_APPEAL_SIGNAL_CUSTOM_INPUT_CHANGE", userInput };
              obj.dispatch(obj2);
              const obj3 = closure_1_1(paths[12]);
              obj3.hideActionSheet("AppealIngestionFreeTextAppealReasonActionSheet");
            },
            onClose() {
              const obj = closure_1_1(paths[12]);
              return obj.hideActionSheet("AppealIngestionFreeTextAppealReasonActionSheet");
            }
          };
          return obj.openLazy(require("asyncRequire")(paths[13], paths.paths), "AppealIngestionFreeTextAppealReasonActionSheet", obj2);
        },
      children: stringResult2
    };
    const Text = tmp2(5710).Text;
    if (stateFromStores2.length > 0) {
      const intl4 = tmp2(1113).intl;
      stringResult2 = intl4.string(tmp2(1113).t.tnE3bZ);
    } else {
      const intl3 = tmp2(1113).intl;
      stringResult2 = intl3.string(tmp2(1113).t.uoQFIp);
    }
    isDsaEligible = tmp10(Text, obj7);
  }
  items5[1] = isDsaEligible;
  let tmp10Result = flagged_content.length > 0;
  if (tmp10Result) {
    const obj8 = { flaggedContent: flagged_content };
    tmp10Result = tmp10(tmp12(12473), obj8);
  }
  const obj9 = { children: items3 };
  items5[2] = tmp10Result;
  const obj10 = { classification: safetyHubClassification.classification };
  items5[3] = hasOwnProperty(AppealIngestionPolicySummaryDefault, obj10);
  items3[1] = metroRequire(tmp11, obj5);
  return metroRequire(AppealIngestionModalScreen, obj9);
};
