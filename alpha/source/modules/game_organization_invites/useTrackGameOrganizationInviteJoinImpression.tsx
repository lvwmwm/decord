// Module ID: 12784
// Function ID: 12785
// Name: useTrackGameOrganizationInviteJoinImpression
// Dependencies: [12014, 12785, 5932, 1267, 12774, 2]
// Exports: default

// Module 12784 (useTrackGameOrganizationInviteJoinImpression)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5932 */;
import useGameOrganizationCharacterModeNameDefault from "useGameOrganizationCharacterModeName" /* 12785 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12014 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
({ GameOrganizationInviteAcceptFailureReason: c3, GameOrganizationInviteAcceptStatus: closure_4, GameOrganizationLinkedGuildJoinStatus: hasOwnProperty } = GameOrganizationInviteConstants);
const result = size.fileFinishedImporting("modules/game_organization_invites/useTrackGameOrganizationInviteJoinImpression.tsx");

export default function useTrackGameOrganizationInviteJoinImpression(arg0) {
  let accountLinkRequired;
  let invite;
  let result;
  let step;
  let tmp10;
  let tmp13;
  let tmp16;
  let tmp7;
  let type;
  ({ invite, step, result } = arg0);
  ({ type, accountLinkRequired } = arg0);
  let id;
  const tmp3 = useGameOrganizationCharacterModeNameDefault;
  if (invite != null) {
    id = invite.application.id;
  }
  const obj = { type, name: discord_common_AnalyticsUtils.ImpressionNames.GAME_ORGANIZATION_INVITE_JOIN, properties: tmp7 };
  const tmp3Result = tmp3(id);
  tmp7 = undefined;
  const tmpResult = useTrackImpressionDefault;
  if (null != invite) {
    if (null != step) {
      const obj2 = { step, account_link_required: accountLinkRequired, join_status: tmp10, join_failure_reason: tmp13, guild_join_status: tmp16 };
      const merged = Object.assign(tmp(12774)(invite, tmp3Result));
      tmp10 = undefined;
      if (null != result) {
        tmp10 = React3[result.joinStatus];
      }
      let failureReason;
      if (result != null) {
        failureReason = result.failureReason;
      }
      tmp13 = undefined;
      if (null != failureReason) {
        tmp13 = _false[result.failureReason];
      }
      let guildJoinStatus;
      if (result != null) {
        guildJoinStatus = result.guildJoinStatus;
      }
      tmp16 = undefined;
      if (null != guildJoinStatus) {
        tmp16 = hasOwnProperty[result.guildJoinStatus];
      }
      tmp7 = obj2;
    }
  }
  const tmp18 = null == invite || null == step;
  tmpResult(obj, { disableTrack: tmp18 });
};
