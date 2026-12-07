// Module ID: 13164
// Function ID: 13165
// Dependencies: [2, 13165, 13166, 13168, 13169, 13170]

// Module 13164
import ChannelBadge from "ChannelBadge" /* 13165 */;
import VocalChannelJoinButtonDefault from "VocalChannelJoinButton" /* 13166 */;
import Divider from "Divider" /* 13168 */;
import NewBadgeDefault from "NewBadge" /* 13169 */;
import GuildSearchAndInviteDefault from "GuildSearchAndInvite" /* 13170 */;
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
