// Module ID: 14164
// Function ID: 14165
// Name: CreateGuildIcons
// Dependencies: [13780, 13784, 13782, 13783, 13785, 13786, 13781, 14165, 14168, 14172, 14176, 14180, 14184, 14188, 2]

// Module 14164 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13780 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13781 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13782 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13783 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13784 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13785 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13786 */;
import PencilIllocon from "PencilIllocon" /* 14165 */;
import ControllerIllocon from "ControllerIllocon" /* 14168 */;
import HeartIllocon from "HeartIllocon" /* 14172 */;
import AppleIllocon from "AppleIllocon" /* 14176 */;
import BookIllocon from "BookIllocon" /* 14180 */;
import PaintIllocon from "PaintIllocon" /* 14184 */;
import LeafIllocon from "LeafIllocon" /* 14188 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
