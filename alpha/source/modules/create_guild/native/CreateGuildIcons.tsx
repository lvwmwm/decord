// Module ID: 13745
// Function ID: 13746
// Name: CreateGuildIcons
// Dependencies: [13309, 13313, 13311, 13312, 13314, 13315, 13310, 13746, 13749, 13753, 13757, 13761, 13765, 13769, 2]

// Module 13745 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13309 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13310 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13311 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13312 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13313 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13314 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13315 */;
import PencilIllocon from "PencilIllocon" /* 13746 */;
import ControllerIllocon from "ControllerIllocon" /* 13749 */;
import HeartIllocon from "HeartIllocon" /* 13753 */;
import AppleIllocon from "AppleIllocon" /* 13757 */;
import BookIllocon from "BookIllocon" /* 13761 */;
import PaintIllocon from "PaintIllocon" /* 13765 */;
import LeafIllocon from "LeafIllocon" /* 13769 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
