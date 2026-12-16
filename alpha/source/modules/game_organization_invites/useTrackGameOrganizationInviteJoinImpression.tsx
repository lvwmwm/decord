// Module ID: 12488
// Function ID: 12489
// Name: useTrackGameOrganizationInviteJoinImpression
// Dependencies: [5838, 1267, 12478, 2]
// Exports: default

// Module 12488 (useTrackGameOrganizationInviteJoinImpression)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5838 */;
import size from "module_2" /* 2 */;

let tmp;
const getGameOrganizationInviteAnalyticsPropertiesDefault = tmp(12478);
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
