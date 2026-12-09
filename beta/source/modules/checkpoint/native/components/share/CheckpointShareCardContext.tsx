// Module ID: 12551
// Function ID: 12552
// Name: CheckpointShareCardContext
// Dependencies: [19, 6146, 6144, 2]

// Module 12551 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6144 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6146 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
