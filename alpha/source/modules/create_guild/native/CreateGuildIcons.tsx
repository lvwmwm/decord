// Module ID: 13729
// Function ID: 13730
// Name: CreateGuildIcons
// Dependencies: [13294, 13298, 13296, 13297, 13299, 13300, 13295, 13730, 13733, 13737, 13741, 13745, 13749, 13753, 2]

// Module 13729 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13294 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13295 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13296 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13297 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13298 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13299 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13300 */;
import PencilIllocon from "PencilIllocon" /* 13730 */;
import ControllerIllocon from "ControllerIllocon" /* 13733 */;
import HeartIllocon from "HeartIllocon" /* 13737 */;
import AppleIllocon from "AppleIllocon" /* 13741 */;
import BookIllocon from "BookIllocon" /* 13745 */;
import PaintIllocon from "PaintIllocon" /* 13749 */;
import LeafIllocon from "LeafIllocon" /* 13753 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
