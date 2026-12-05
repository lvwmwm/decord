// Module ID: 12505
// Function ID: 12506
// Name: CheckpointShareCardContext
// Dependencies: [19, 6143, 6141, 2]

// Module 12505 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6141 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6143 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
