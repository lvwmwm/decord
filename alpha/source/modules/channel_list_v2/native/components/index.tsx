// Module ID: 13734
// Function ID: 13735
// Dependencies: [2, 13735, 13736, 13738, 13739, 13740]

// Module 13734
import ChannelBadge from "ChannelBadge" /* 13735 */;
import VocalChannelJoinButtonDefault from "VocalChannelJoinButton" /* 13736 */;
import Divider from "Divider" /* 13738 */;
import NewBadgeDefault from "NewBadge" /* 13739 */;
import GuildSearchAndInviteDefault from "GuildSearchAndInvite" /* 13740 */;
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
