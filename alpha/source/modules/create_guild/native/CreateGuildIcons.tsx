// Module ID: 13989
// Function ID: 13990
// Name: CreateGuildIcons
// Dependencies: [13605, 13609, 13607, 13608, 13610, 13611, 13606, 13990, 13993, 13997, 14001, 14005, 14009, 14013, 2]

// Module 13989 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13605 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13606 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13607 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13608 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13609 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13610 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13611 */;
import PencilIllocon from "PencilIllocon" /* 13990 */;
import ControllerIllocon from "ControllerIllocon" /* 13993 */;
import HeartIllocon from "HeartIllocon" /* 13997 */;
import AppleIllocon from "AppleIllocon" /* 14001 */;
import BookIllocon from "BookIllocon" /* 14005 */;
import PaintIllocon from "PaintIllocon" /* 14009 */;
import LeafIllocon from "LeafIllocon" /* 14013 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
