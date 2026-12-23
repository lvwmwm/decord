// Module ID: 14154
// Function ID: 14155
// Name: CreateGuildIcons
// Dependencies: [13770, 13774, 13772, 13773, 13775, 13776, 13771, 14155, 14158, 14162, 14166, 14170, 14174, 14178, 2]

// Module 14154 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13770 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13771 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13772 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13773 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13774 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13775 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13776 */;
import PencilIllocon from "PencilIllocon" /* 14155 */;
import ControllerIllocon from "ControllerIllocon" /* 14158 */;
import HeartIllocon from "HeartIllocon" /* 14162 */;
import AppleIllocon from "AppleIllocon" /* 14166 */;
import BookIllocon from "BookIllocon" /* 14170 */;
import PaintIllocon from "PaintIllocon" /* 14174 */;
import LeafIllocon from "LeafIllocon" /* 14178 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
