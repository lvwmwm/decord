// Module ID: 13752
// Function ID: 13753
// Name: CreateGuildIcons
// Dependencies: [13316, 13320, 13318, 13319, 13321, 13322, 13317, 13753, 13756, 13760, 13764, 13768, 13772, 13776, 2]

// Module 13752 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13316 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13317 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13318 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13319 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13320 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13321 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13322 */;
import PencilIllocon from "PencilIllocon" /* 13753 */;
import ControllerIllocon from "ControllerIllocon" /* 13756 */;
import HeartIllocon from "HeartIllocon" /* 13760 */;
import AppleIllocon from "AppleIllocon" /* 13764 */;
import BookIllocon from "BookIllocon" /* 13768 */;
import PaintIllocon from "PaintIllocon" /* 13772 */;
import LeafIllocon from "LeafIllocon" /* 13776 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
