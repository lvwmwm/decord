// Module ID: 13898
// Function ID: 13899
// Name: CreateGuildIcons
// Dependencies: [13511, 13515, 13513, 13514, 13516, 13517, 13512, 13899, 13902, 13906, 13910, 13914, 13918, 13922, 2]

// Module 13898 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13511 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13512 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13513 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13514 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13515 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13516 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13517 */;
import PencilIllocon from "PencilIllocon" /* 13899 */;
import ControllerIllocon from "ControllerIllocon" /* 13902 */;
import HeartIllocon from "HeartIllocon" /* 13906 */;
import AppleIllocon from "AppleIllocon" /* 13910 */;
import BookIllocon from "BookIllocon" /* 13914 */;
import PaintIllocon from "PaintIllocon" /* 13918 */;
import LeafIllocon from "LeafIllocon" /* 13922 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
