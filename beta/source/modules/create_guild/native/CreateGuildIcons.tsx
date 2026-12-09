// Module ID: 13640
// Function ID: 13641
// Name: CreateGuildIcons
// Dependencies: [13201, 13205, 13203, 13204, 13206, 13207, 13202, 13641, 13644, 13648, 13652, 13656, 13660, 13664, 2]

// Module 13640 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13201 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13202 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13203 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13204 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13205 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13206 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13207 */;
import PencilIllocon from "PencilIllocon" /* 13641 */;
import ControllerIllocon from "ControllerIllocon" /* 13644 */;
import HeartIllocon from "HeartIllocon" /* 13648 */;
import AppleIllocon from "AppleIllocon" /* 13652 */;
import BookIllocon from "BookIllocon" /* 13656 */;
import PaintIllocon from "PaintIllocon" /* 13660 */;
import LeafIllocon from "LeafIllocon" /* 13664 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
