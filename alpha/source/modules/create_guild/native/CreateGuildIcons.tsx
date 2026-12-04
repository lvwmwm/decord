// Module ID: 13534
// Function ID: 13535
// Name: CreateGuildIcons
// Dependencies: [13096, 13100, 13098, 13099, 13101, 13102, 13097, 13535, 13538, 13542, 13546, 13550, 13554, 13558, 2]

// Module 13534 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13096 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13097 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13098 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13099 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13100 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13101 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13102 */;
import PencilIllocon from "PencilIllocon" /* 13535 */;
import ControllerIllocon from "ControllerIllocon" /* 13538 */;
import HeartIllocon from "HeartIllocon" /* 13542 */;
import AppleIllocon from "AppleIllocon" /* 13546 */;
import BookIllocon from "BookIllocon" /* 13550 */;
import PaintIllocon from "PaintIllocon" /* 13554 */;
import LeafIllocon from "LeafIllocon" /* 13558 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
