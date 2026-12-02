// Module ID: 13772
// Function ID: 13773
// Name: CreateGuildIcons
// Dependencies: [13340, 13344, 13342, 13343, 13345, 13346, 13341, 13773, 13776, 13780, 13784, 13788, 13792, 13796, 2]

// Module 13772 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13340 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13341 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13342 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13343 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13344 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13345 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13346 */;
import PencilIllocon from "PencilIllocon" /* 13773 */;
import ControllerIllocon from "ControllerIllocon" /* 13776 */;
import HeartIllocon from "HeartIllocon" /* 13780 */;
import AppleIllocon from "AppleIllocon" /* 13784 */;
import BookIllocon from "BookIllocon" /* 13788 */;
import PaintIllocon from "PaintIllocon" /* 13792 */;
import LeafIllocon from "LeafIllocon" /* 13796 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
