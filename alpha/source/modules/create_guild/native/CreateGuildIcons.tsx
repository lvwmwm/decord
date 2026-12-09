// Module ID: 13672
// Function ID: 13673
// Name: CreateGuildIcons
// Dependencies: [13234, 13238, 13236, 13237, 13239, 13240, 13235, 13673, 13676, 13680, 13684, 13688, 13692, 13696, 2]

// Module 13672 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13234 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13235 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13236 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13237 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13238 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13239 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13240 */;
import PencilIllocon from "PencilIllocon" /* 13673 */;
import ControllerIllocon from "ControllerIllocon" /* 13676 */;
import HeartIllocon from "HeartIllocon" /* 13680 */;
import AppleIllocon from "AppleIllocon" /* 13684 */;
import BookIllocon from "BookIllocon" /* 13688 */;
import PaintIllocon from "PaintIllocon" /* 13692 */;
import LeafIllocon from "LeafIllocon" /* 13696 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
