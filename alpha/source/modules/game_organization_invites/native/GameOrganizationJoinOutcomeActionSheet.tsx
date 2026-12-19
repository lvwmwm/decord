// Module ID: 12634
// Function ID: 12635
// Name: GameOrganizationJoinOutcomeActionSheet
// Dependencies: [19, 11852, 21, 5736, 12627, 12614, 12616, 1267, 10889, 7719, 5841, 2]
// Exports: default

// Module 12634 (GameOrganizationJoinOutcomeActionSheet)
import Fragment from "Fragment" /* 21 */;
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import PromoSheet2 from "PromoSheet" /* 10889 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12614 */;
import useTrackGameOrganizationInviteJoinImpressionDefault from "useTrackGameOrganizationInviteJoinImpression" /* 12616 */;
import useGameOrganizationJoinOutcomeDefault from "useGameOrganizationJoinOutcome" /* 12627 */;
import react from "react" /* 19 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11852 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
function hideSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(React3);
}
({ GameOrganizationInviteJoinImpressionSteps: c3, GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY: closure_4 } = GameOrganizationInviteConstants);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinOutcomeActionSheet.tsx");

export default function GameOrganizationJoinOutcomeActionSheet(code) {
  let cta;
  let subtitle;
  let title;
  code = code.code;
  ({ cta, title, subtitle } = useGameOrganizationJoinOutcomeDefault(code, code.result, hideSheet));
  useGameOrganizationJoinOutcomeDefault(code, code.result, hideSheet);
  const obj = { invite: useResolvedGameOrganizationInviteDefault(code), step: constants.OUTCOME, type: discord_common_AnalyticsUtils.ImpressionTypes.HALFSHEET };
  const tmp3 = useTrackGameOrganizationInviteJoinImpressionDefault;
  tmp3(obj);
  const PromoSheet = PromoSheet2.PromoSheet;
  return <PromoSheet header={null} title={title} description={subtitle} actions={null} />;
};
