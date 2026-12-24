// Module ID: 14162
// Function ID: 14163
// Name: CreateGuildIcons
// Dependencies: [13778, 13782, 13780, 13781, 13783, 13784, 13779, 14163, 14166, 14170, 14174, 14178, 14182, 14186, 2]

// Module 14162 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13778 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13779 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13780 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13781 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13782 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13783 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13784 */;
import PencilIllocon from "PencilIllocon" /* 14163 */;
import ControllerIllocon from "ControllerIllocon" /* 14166 */;
import HeartIllocon from "HeartIllocon" /* 14170 */;
import AppleIllocon from "AppleIllocon" /* 14174 */;
import BookIllocon from "BookIllocon" /* 14178 */;
import PaintIllocon from "PaintIllocon" /* 14182 */;
import LeafIllocon from "LeafIllocon" /* 14186 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
