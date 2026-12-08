// Module ID: 12246
// Function ID: 12247
// Name: useTrackGameOrganizationInviteJoinImpression
// Dependencies: [5718, 1266, 12237, 2]
// Exports: default

// Module 12246 (useTrackGameOrganizationInviteJoinImpression)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5718 */;
import size from "module_2" /* 2 */;

let tmp;
const getGameOrganizationInviteAnalyticsPropertiesDefault = tmp(12237);
const result = size.fileFinishedImporting("modules/game_organization_invites/useTrackGameOrganizationInviteJoinImpression.tsx");

export default function useTrackGameOrganizationInviteJoinImpression(arg0) {
  let accountLinkRequired;
  let invite;
  let step;
  let tmp4;
  let type;
  ({ invite, step } = arg0);
  ({ type, accountLinkRequired } = arg0);
  const obj = { type, name: discord_common_AnalyticsUtils.ImpressionNames.GAME_ORGANIZATION_INVITE_JOIN, properties: tmp4 };
  tmp4 = undefined;
  const tmp3 = useTrackImpressionDefault;
  if (null != invite) {
    if (null != step) {
      const obj2 = { step, account_link_required: accountLinkRequired };
      const merged = Object.assign(getGameOrganizationInviteAnalyticsPropertiesDefault(invite));
      tmp4 = obj2;
    }
  }
  const tmp7 = null == invite || null == step;
  tmp3(obj, { disableTrack: tmp7 });
};
