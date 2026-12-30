// Module ID: 14250
// Function ID: 14251
// Name: CreateGuildIcons
// Dependencies: [13866, 13870, 13868, 13869, 13871, 13872, 13867, 14251, 14254, 14258, 14262, 14266, 14270, 14274, 2]

// Module 14250 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13866 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13867 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13868 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13869 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13870 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13871 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13872 */;
import PencilIllocon from "PencilIllocon" /* 14251 */;
import ControllerIllocon from "ControllerIllocon" /* 14254 */;
import HeartIllocon from "HeartIllocon" /* 14258 */;
import AppleIllocon from "AppleIllocon" /* 14262 */;
import BookIllocon from "BookIllocon" /* 14266 */;
import PaintIllocon from "PaintIllocon" /* 14270 */;
import LeafIllocon from "LeafIllocon" /* 14274 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
