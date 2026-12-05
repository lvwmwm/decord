// Module ID: 13594
// Function ID: 13595
// Name: CreateGuildIcons
// Dependencies: [13156, 13160, 13158, 13159, 13161, 13162, 13157, 13595, 13598, 13602, 13606, 13610, 13614, 13618, 2]

// Module 13594 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13156 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13157 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13158 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13159 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13160 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13161 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13162 */;
import PencilIllocon from "PencilIllocon" /* 13595 */;
import ControllerIllocon from "ControllerIllocon" /* 13598 */;
import HeartIllocon from "HeartIllocon" /* 13602 */;
import AppleIllocon from "AppleIllocon" /* 13606 */;
import BookIllocon from "BookIllocon" /* 13610 */;
import PaintIllocon from "PaintIllocon" /* 13614 */;
import LeafIllocon from "LeafIllocon" /* 13618 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
