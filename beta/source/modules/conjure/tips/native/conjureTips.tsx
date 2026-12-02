// Module ID: 18751
// Function ID: 18752
// Name: conjureTips
// Dependencies: [18752, 18758, 18759, 2]

// Module 18751 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 18752 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 18758 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 18759 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
