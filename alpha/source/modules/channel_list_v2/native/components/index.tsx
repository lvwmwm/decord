// Module ID: 13477
// Function ID: 13478
// Dependencies: [2, 13478, 13479, 13481, 13482, 13483]

// Module 13477
import ChannelBadge from "ChannelBadge" /* 13478 */;
import VocalChannelJoinButtonDefault from "VocalChannelJoinButton" /* 13479 */;
import Divider from "Divider" /* 13481 */;
import NewBadgeDefault from "NewBadge" /* 13482 */;
import GuildSearchAndInviteDefault from "GuildSearchAndInvite" /* 13483 */;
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
