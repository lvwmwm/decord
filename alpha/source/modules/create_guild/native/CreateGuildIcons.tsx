// Module ID: 13921
// Function ID: 13922
// Name: CreateGuildIcons
// Dependencies: [13534, 13538, 13536, 13537, 13539, 13540, 13535, 13922, 13925, 13929, 13933, 13937, 13941, 13945, 2]

// Module 13921 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13534 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13535 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13536 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13537 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13538 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13539 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13540 */;
import PencilIllocon from "PencilIllocon" /* 13922 */;
import ControllerIllocon from "ControllerIllocon" /* 13925 */;
import HeartIllocon from "HeartIllocon" /* 13929 */;
import AppleIllocon from "AppleIllocon" /* 13933 */;
import BookIllocon from "BookIllocon" /* 13937 */;
import PaintIllocon from "PaintIllocon" /* 13941 */;
import LeafIllocon from "LeafIllocon" /* 13945 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
