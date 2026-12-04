// Module ID: 13773
// Function ID: 13774
// Name: CreateGuildIcons
// Dependencies: [13341, 13345, 13343, 13344, 13346, 13347, 13342, 13774, 13777, 13781, 13785, 13789, 13793, 13797, 2]

// Module 13773 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13341 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13342 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13343 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13344 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13345 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13346 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13347 */;
import PencilIllocon from "PencilIllocon" /* 13774 */;
import ControllerIllocon from "ControllerIllocon" /* 13777 */;
import HeartIllocon from "HeartIllocon" /* 13781 */;
import AppleIllocon from "AppleIllocon" /* 13785 */;
import BookIllocon from "BookIllocon" /* 13789 */;
import PaintIllocon from "PaintIllocon" /* 13793 */;
import LeafIllocon from "LeafIllocon" /* 13797 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
