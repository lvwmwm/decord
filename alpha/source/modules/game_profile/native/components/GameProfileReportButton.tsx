// Module ID: 9722
// Function ID: 9723
// Name: GameProfileReportButton
// Dependencies: [19, 21, 5764, 9518, 5903, 9723, 2127, 9723, 5869, 1114, 2]
// Exports: default

// Module 9722 (GameProfileReportButton)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9518 */;
import GameDetectionReportModal from "GameDetectionReportModal" /* 9723 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileReportButton.tsx");

export default function GameProfileReportButton(applicationId) {
  applicationId = applicationId.applicationId;
  const trackAction = applicationId.trackAction;
  const items = [applicationId, trackAction];
  const callback = react.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.Feedback);
    const pushLazy = ModalActionCreatorsDefault.pushLazy;
    const obj2 = { applicationId };
    ModalActionCreatorsDefault;
    const tmp4 = asyncRequire(9723, dependencyMap.paths);
    pushLazy(tmp4, obj2, GameDetectionReportModal.MODAL_KEY);
  }, items);
  const Button = applicationId(5869).Button;
  const intl = applicationId(1114).intl;
  return <Button variant="secondary" size="md" text={intl.string(applicationId(1114).t.qP2cXd)} onPress={callback} />;
};
