// Module ID: 18695
// Function ID: 18696
// Name: conjureTips
// Dependencies: [18696, 18702, 18703, 2]

// Module 18695 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 18696 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 18702 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 18703 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
