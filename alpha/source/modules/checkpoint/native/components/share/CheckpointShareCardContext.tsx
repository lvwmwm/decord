// Module ID: 12964
// Function ID: 12965
// Name: CheckpointShareCardContext
// Dependencies: [19, 6265, 6263, 2]

// Module 12964 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6263 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6265 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
