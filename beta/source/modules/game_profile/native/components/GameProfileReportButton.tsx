// Module ID: 14312
// Function ID: 14313
// Name: GameProfileReportButton
// Dependencies: [19, 21, 5315, 8812, 6188, 14313, 2121, 14313, 5699, 1112, 2]
// Exports: default

// Module 14312 (GameProfileReportButton)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 8812 */;
import GameDetectionReportModal from "GameDetectionReportModal" /* 14313 */;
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
    const tmp4 = asyncRequire(14313, dependencyMap.paths);
    pushLazy(tmp4, obj2, GameDetectionReportModal.MODAL_KEY);
  }, items);
  const Button = applicationId(5699).Button;
  const intl = applicationId(1112).intl;
  return <Button variant="secondary" size="md" text={intl.string(applicationId(1112).t.qP2cXd)} onPress={callback} />;
};
