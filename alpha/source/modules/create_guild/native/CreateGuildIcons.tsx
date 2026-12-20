// Module ID: 13990
// Function ID: 13991
// Name: CreateGuildIcons
// Dependencies: [13606, 13610, 13608, 13609, 13611, 13612, 13607, 13991, 13994, 13998, 14002, 14006, 14010, 14014, 2]

// Module 13990 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13606 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13607 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13608 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13609 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13610 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13611 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13612 */;
import PencilIllocon from "PencilIllocon" /* 13991 */;
import ControllerIllocon from "ControllerIllocon" /* 13994 */;
import HeartIllocon from "HeartIllocon" /* 13998 */;
import AppleIllocon from "AppleIllocon" /* 14002 */;
import BookIllocon from "BookIllocon" /* 14006 */;
import PaintIllocon from "PaintIllocon" /* 14010 */;
import LeafIllocon from "LeafIllocon" /* 14014 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
