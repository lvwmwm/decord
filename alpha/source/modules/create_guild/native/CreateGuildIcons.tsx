// Module ID: 14346
// Function ID: 14347
// Name: CreateGuildIcons
// Dependencies: [13966, 13970, 13968, 13969, 13971, 13972, 13967, 14347, 14350, 14354, 14358, 14362, 14366, 14370, 2]

// Module 14346 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13966 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13967 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13968 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13969 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13970 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13971 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13972 */;
import PencilIllocon from "PencilIllocon" /* 14347 */;
import ControllerIllocon from "ControllerIllocon" /* 14350 */;
import HeartIllocon from "HeartIllocon" /* 14354 */;
import AppleIllocon from "AppleIllocon" /* 14358 */;
import BookIllocon from "BookIllocon" /* 14362 */;
import PaintIllocon from "PaintIllocon" /* 14366 */;
import LeafIllocon from "LeafIllocon" /* 14370 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
