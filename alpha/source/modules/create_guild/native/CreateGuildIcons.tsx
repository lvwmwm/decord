// Module ID: 14333
// Function ID: 14334
// Name: CreateGuildIcons
// Dependencies: [13955, 13959, 13957, 13958, 13960, 13961, 13956, 14334, 14337, 14341, 14345, 14349, 14353, 14357, 2]

// Module 14333 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13955 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13956 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13957 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13958 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13959 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13960 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13961 */;
import PencilIllocon from "PencilIllocon" /* 14334 */;
import ControllerIllocon from "ControllerIllocon" /* 14337 */;
import HeartIllocon from "HeartIllocon" /* 14341 */;
import AppleIllocon from "AppleIllocon" /* 14345 */;
import BookIllocon from "BookIllocon" /* 14349 */;
import PaintIllocon from "PaintIllocon" /* 14353 */;
import LeafIllocon from "LeafIllocon" /* 14357 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
