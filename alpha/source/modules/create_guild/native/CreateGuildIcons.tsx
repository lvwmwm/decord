// Module ID: 14035
// Function ID: 14036
// Name: CreateGuildIcons
// Dependencies: [13651, 13655, 13653, 13654, 13656, 13657, 13652, 14036, 14039, 14043, 14047, 14051, 14055, 14059, 2]

// Module 14035 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13651 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13652 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13653 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13654 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13655 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13656 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13657 */;
import PencilIllocon from "PencilIllocon" /* 14036 */;
import ControllerIllocon from "ControllerIllocon" /* 14039 */;
import HeartIllocon from "HeartIllocon" /* 14043 */;
import AppleIllocon from "AppleIllocon" /* 14047 */;
import BookIllocon from "BookIllocon" /* 14051 */;
import PaintIllocon from "PaintIllocon" /* 14055 */;
import LeafIllocon from "LeafIllocon" /* 14059 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
