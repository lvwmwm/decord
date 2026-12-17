// Module ID: 9706
// Function ID: 9707
// Name: GameProfileReportButton
// Dependencies: [19, 21, 5755, 9502, 5894, 9707, 2127, 9707, 5860, 1114, 2]
// Exports: default

// Module 9706 (GameProfileReportButton)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9502 */;
import GameDetectionReportModal from "GameDetectionReportModal" /* 9707 */;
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
    const tmp4 = asyncRequire(9707, dependencyMap.paths);
    pushLazy(tmp4, obj2, GameDetectionReportModal.MODAL_KEY);
  }, items);
  const Button = applicationId(5860).Button;
  const intl = applicationId(1114).intl;
  return <Button variant="secondary" size="md" text={intl.string(applicationId(1114).t.qP2cXd)} onPress={callback} />;
};
