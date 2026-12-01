// Module ID: 13714
// Function ID: 13715
// Name: CreateGuildIcons
// Dependencies: [13282, 13286, 13284, 13285, 13287, 13288, 13283, 13715, 13718, 13722, 13726, 13730, 13734, 13738, 2]

// Module 13714 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13282 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13283 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13284 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13285 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13286 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13287 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13288 */;
import PencilIllocon from "PencilIllocon" /* 13715 */;
import ControllerIllocon from "ControllerIllocon" /* 13718 */;
import HeartIllocon from "HeartIllocon" /* 13722 */;
import AppleIllocon from "AppleIllocon" /* 13726 */;
import BookIllocon from "BookIllocon" /* 13730 */;
import PaintIllocon from "PaintIllocon" /* 13734 */;
import LeafIllocon from "LeafIllocon" /* 13738 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
