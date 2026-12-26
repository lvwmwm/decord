// Module ID: 19661
// Function ID: 19662
// Name: conjureTips
// Dependencies: [19662, 19669, 19670, 2]

// Module 19661 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19662 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19669 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19670 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
