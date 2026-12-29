// Module ID: 14232
// Function ID: 14233
// Name: CreateGuildIcons
// Dependencies: [13848, 13852, 13850, 13851, 13853, 13854, 13849, 14233, 14236, 14240, 14244, 14248, 14252, 14256, 2]

// Module 14232 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13848 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13849 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13850 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13851 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13852 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13853 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13854 */;
import PencilIllocon from "PencilIllocon" /* 14233 */;
import ControllerIllocon from "ControllerIllocon" /* 14236 */;
import HeartIllocon from "HeartIllocon" /* 14240 */;
import AppleIllocon from "AppleIllocon" /* 14244 */;
import BookIllocon from "BookIllocon" /* 14248 */;
import PaintIllocon from "PaintIllocon" /* 14252 */;
import LeafIllocon from "LeafIllocon" /* 14256 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
