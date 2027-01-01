// Module ID: 13023
// Function ID: 13024
// Name: GameOrganizationJoinOutcomeActionSheet
// Dependencies: [19, 12160, 21, 5835, 13016, 13001, 13003, 1267, 11008, 7818, 5940, 2]
// Exports: default

// Module 13023 (GameOrganizationJoinOutcomeActionSheet)
import Fragment from "Fragment" /* 21 */;
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import PromoSheet2 from "PromoSheet" /* 11008 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 13001 */;
import useTrackGameOrganizationInviteJoinImpressionDefault from "useTrackGameOrganizationInviteJoinImpression" /* 13003 */;
import useGameOrganizationJoinOutcomeDefault from "useGameOrganizationJoinOutcome" /* 13016 */;
import react from "react" /* 19 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12160 */;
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

export default function GameOrganizationJoinOutcomeActionSheet(arg0) {
  let code;
  let cta;
  let result;
  let subtitle;
  let title;
  ({ code, result } = arg0);
  ({ cta, title, subtitle } = useGameOrganizationJoinOutcomeDefault(code, result, hideSheet));
  useGameOrganizationJoinOutcomeDefault(code, result, hideSheet);
  const obj = { invite: useResolvedGameOrganizationInviteDefault(code), step: constants.OUTCOME, type: discord_common_AnalyticsUtils.ImpressionTypes.HALFSHEET, result };
  const tmp3 = useTrackGameOrganizationInviteJoinImpressionDefault;
  tmp3(obj);
  const PromoSheet = PromoSheet2.PromoSheet;
  return <PromoSheet header={null} title={title} description={subtitle} actions={null} />;
};
