// Module ID: 15323
// Function ID: 15324
// Name: InviteEmbed
// Dependencies: [6022, 1392, 1071, 6035, 15324, 6033, 15328, 15330, 15331, 15334, 15336, 2]
// Exports: createInviteEmbed

// Module 15323 (InviteEmbed)
import InviteTypeUtils from "InviteTypeUtils" /* 6033 */;
import Constants2 from "Constants" /* 6035 */;
import GuildInvite from "GuildInvite" /* 15324 */;
import GroupDMInvite from "GroupDMInvite" /* 15328 */;
import FriendInvite from "FriendInvite" /* 15330 */;
import GuildScheduledEventEmbed from "GuildScheduledEventEmbed" /* 15331 */;
import EmbeddedActivityInviteEmbed from "EmbeddedActivityInviteEmbed" /* 15334 */;
import GuildProfileInvite from "GuildProfileInvite" /* 15336 */;
import InviteStore from "InviteStore" /* 6022 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
({ InviteStates: closure_4, AbortCodes: hasOwnProperty } = Constants);
const InviteTypes = Constants2.InviteTypes;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/embeds/coded_links/InviteEmbed.tsx");

export function createInviteEmbed(author, code, theme) {
  const invite = InviteStore.getInvite(code);
  if (null == invite) {
    return null;
  } else {
    let id;
    const currentUser = UserStore.getCurrentUser();
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (invite.state === constants.RESOLVING) {
      const obj13 = GuildInvite;
      return obj13.createResolvingGuildInvite(theme);
    } else {
      if (invite.state !== constants.EXPIRED) {
        if (invite.state !== constants.BANNED) {
          if (invite.state === constants.ERROR) {
            if (InviteStore.isTransientResolveFailure(code)) {
              return null;
            } else {
              let erroredGuildInvite;
              const inviteError = obj.getInviteError(code);
              if (null == inviteError) {
                const obj11 = GuildInvite;
                erroredGuildInvite = obj11.createErroredGuildInvite(code, tmp26, theme);
              } else if (inviteError.code === hasOwnProperty.INVITES_DISABLED) {
                const obj10 = GuildInvite;
                erroredGuildInvite = obj10.createDisabledGuildInvite(invite, theme);
              } else {
                const obj9 = GuildInvite;
                erroredGuildInvite = obj9.createErroredGuildInvite(code, tmp26, theme);
              }
              return erroredGuildInvite;
            }
          } else {
            const obj14 = InviteTypeUtils;
            const inviteType = obj14.getInviteType(invite);
            if (InviteTypes.GROUP_DM === inviteType) {
              const tmp27Result = GroupDMInvite;
              return tmp27Result.createGroupDMInvite(invite, id === tmp4, theme);
            } else if (tmp30.FRIEND === inviteType) {
              const tmp27Result7 = FriendInvite;
              return tmp27Result7.createFriendInvite(invite, id === tmp4, id, theme);
            } else {
              const tmp27Result8 = InviteTypeUtils;
              const guildInviteExtendedType = tmp27Result8.getGuildInviteExtendedType(invite);
              if (InviteTypeUtils.GuildInviteExtendedType.EVENT === guildInviteExtendedType) {
                const tmp27Result9 = GuildScheduledEventEmbed;
                return tmp27Result9.createGuildScheduledEventInviteEmbed(invite, theme);
              } else if (InviteTypeUtils.GuildInviteExtendedType.APPLICATION === guildInviteExtendedType) {
                const obj2 = { inviteCode: invite.code, theme };
                const tmp27Result10 = EmbeddedActivityInviteEmbed;
                return tmp27Result10.createEmbeddedActivityInviteEmbed(obj2);
              } else if (InviteTypeUtils.GuildInviteExtendedType.PROFILE === guildInviteExtendedType) {
                const tmp27Result11 = GuildProfileInvite;
                return tmp27Result11.createGuildProfileInvite(invite, theme);
              } else {
                const tmp27Result12 = GuildInvite;
                return tmp27Result12.createGuildInvite(invite, id === tmp4, theme);
              }
            }
          }
        }
      }
      const obj12 = GuildInvite;
      return obj12.createExpiredGuildInvite(author, id === tmp4, theme);
    }
  }
}
