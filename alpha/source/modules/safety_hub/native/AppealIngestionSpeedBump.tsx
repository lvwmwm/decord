// Module ID: 12479
// Function ID: 12480
// Name: AppealIngestionSpeedBump
// Dependencies: [19, 17, 8011, 7985, 21, 5189, 504, 12463, 12480, 1113, 12478, 12481, 12486, 12487, 5711, 2]
// Exports: default

// Module 12479 (AppealIngestionSpeedBump)
import react_native from "react-native" /* 17 */;
import AppealIngestionActivitySummaryDefault from "AppealIngestionActivitySummary" /* 12481 */;
import AppealIngestionPolicySummaryDefault from "AppealIngestionPolicySummary" /* 12486 */;
import AppealIngestionExternalLinkDefault from "AppealIngestionExternalLink" /* 12487 */;
import react from "react" /* 19 */;
import SafetyHubStore from "SafetyHubStore" /* 8011 */;
import SafetyHubConstants from "SafetyHubConstants" /* 7985 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
const View = react_native.View;
({ SafetyHubAnalyticsActions: hasOwnProperty, SafetyHubLinks: metroRequire } = SafetyHubConstants);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles({ container: { flex: 1, alignSelf: "stretch", paddingHorizontal: 16 } });
const result = size.fileFinishedImporting("modules/safety_hub/native/AppealIngestionSpeedBump.tsx");

export default function AppealIngestionSpeedBump(arg0) {
  let appealClassificationId;
  let classification;
  let closure_0;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isCoppa;
  let isDeveloperClassification;
  let isDsaEligible;
  let items2;
  ({ isCoppa, isDeveloperClassification } = arg0);
  _require = undefined;
  const items = [SafetyHubStore];
  const tmp = closure_9();
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => appealClassificationId.getAppealClassificationId());
  const obj2 = require("useSafetyHubClassifications");
  const safetyHubClassification = obj2.useSafetyHubClassification(stateFromStores);
  const obj3 = require("useEmitAppealIngestionEvent");
  _require = obj3.useEmitAppealIngestionEvent();
  ({ isDsaEligible, classification } = safetyHubClassification);
  let str;
  if (classification != null) {
    str = classification.explainer_link;
  }
  if (str == null) {
    str = "";
  }
  const classification2 = safetyHubClassification.classification;
  let flagged_content;
  if (classification2 != null) {
    flagged_content = classification2.flagged_content;
  }
  if (flagged_content == null) {
    flagged_content = [];
  }
  const intl = tmp2(1113).intl;
  const stringResult = intl.string(require("intl").t["C5q+pW"]);
  const intl2 = tmp2(1113).intl;
  const stringResult1 = intl2.string(require("intl").t.URt7VI);
  const AppealIngestionModalScreen = tmp2(12478).AppealIngestionModalScreen;
  const items1 = [closure_7(require("AppealIngestionModal").AppealIngestionModalHeader, { headerText: stringResult, subHeaderText: stringResult1 }), ];
  let tmp9Result = flagged_content.length > 0;
  const obj4 = { style: tmp.container, children: items2 };
  const tmp10 = View;
  if (tmp9Result) {
    const obj5 = { flaggedContent: flagged_content };
    tmp9Result = tmp9(AppealIngestionActivitySummaryDefault, obj5);
  }
  items2 = [tmp9Result, , , , , ];
  const obj6 = { classification: safetyHubClassification.classification };
  items2[1] = closure_7(AppealIngestionPolicySummaryDefault, obj6);
  let tmp9Result3 = isCoppa;
  if (tmp9Result3) {
    const obj7 = {
      text: intl3.string(require("intl").t["gJs+kf"]),
      url: constants.AGE_VERIFICATION_LINK,
      onPress() {
          return closure_0(hasOwnProperty.ClickAgeVerificationLink);
        }
    };
    const tmp13Result = AppealIngestionExternalLinkDefault;
    intl3 = tmp2(1113).intl;
    tmp9Result3 = tmp9(tmp13Result, obj7);
  }
  items2[2] = tmp9Result3;
  if (isDeveloperClassification) {
    const obj8 = {
      text: intl4.string(require("intl").t.n9cZTH),
      url: constants.APP_APPEAL_LINK,
      onPress() {
          return closure_0(hasOwnProperty.ClickAppAppealLink);
        }
    };
    const tmp13Result3 = AppealIngestionExternalLinkDefault;
    intl4 = tmp2(1113).intl;
    isDeveloperClassification = tmp9(tmp13Result3, obj8);
  }
  items2[3] = isDeveloperClassification;
  let tmp9Result4 = !isCoppa;
  if (tmp9Result4) {
    const obj9 = {
      text: intl5.string(require("intl").t["Vtyn/7"]),
      url: str,
      onPress() {
          return closure_0(hasOwnProperty.ClickLearnMoreLink);
        }
    };
    const tmp13Result4 = AppealIngestionExternalLinkDefault;
    intl5 = tmp2(1113).intl;
    tmp9Result4 = tmp9(tmp13Result4, obj9);
  }
  items2[4] = tmp9Result4;
  if (isDsaEligible) {
    const obj10 = { variant: "body-xs/normal", children: intl6.format(require("intl").t.WMUgCX, {}) };
    const Text = tmp2(5711).Text;
    intl6 = tmp2(1113).intl;
    isDsaEligible = tmp9(Text, obj10);
  }
  const obj11 = { children: items1 };
  items2[5] = isDsaEligible;
  items1[1] = closure_8(tmp10, obj4);
  return closure_8(AppealIngestionModalScreen, obj11);
};
