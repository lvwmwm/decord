// Module ID: 13638
// Function ID: 13639
// Name: CreateGuildIcons
// Dependencies: [13199, 13203, 13201, 13202, 13204, 13205, 13200, 13639, 13642, 13646, 13650, 13654, 13658, 13662, 2]

// Module 13638 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13199 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13200 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13201 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13202 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13203 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13204 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13205 */;
import PencilIllocon from "PencilIllocon" /* 13639 */;
import ControllerIllocon from "ControllerIllocon" /* 13642 */;
import HeartIllocon from "HeartIllocon" /* 13646 */;
import AppleIllocon from "AppleIllocon" /* 13650 */;
import BookIllocon from "BookIllocon" /* 13654 */;
import PaintIllocon from "PaintIllocon" /* 13658 */;
import LeafIllocon from "LeafIllocon" /* 13662 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
