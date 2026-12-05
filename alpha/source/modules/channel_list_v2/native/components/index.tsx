// Module ID: 13062
// Function ID: 13063
// Dependencies: [2, 13063, 13064, 13066, 13067, 13068]

// Module 13062
import ChannelBadge from "ChannelBadge" /* 13063 */;
import VocalChannelJoinButtonDefault from "VocalChannelJoinButton" /* 13064 */;
import Divider from "Divider" /* 13066 */;
import NewBadgeDefault from "NewBadge" /* 13067 */;
import GuildSearchAndInviteDefault from "GuildSearchAndInvite" /* 13068 */;
import size from "module_2" /* 2 */;

const DividerDefault = Divider;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/components/index.tsx");
const Divider_export = DividerDefault;

export const renderChannelBadge = ChannelBadge.renderChannelBadge;
export const VocalChannelJoinButton = VocalChannelJoinButtonDefault;
export { Divider_export as Divider };
export const DIVIDER_MARGIN_BOTTOM = Divider.DIVIDER_MARGIN_BOTTOM;
export const DIVIDER_MARGIN_TOP = Divider.DIVIDER_MARGIN_TOP;
export const NewBadge = NewBadgeDefault;
export const GuildSearchAndInvite = GuildSearchAndInviteDefault;
