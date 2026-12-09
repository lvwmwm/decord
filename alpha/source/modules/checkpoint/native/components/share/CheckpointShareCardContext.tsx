// Module ID: 12585
// Function ID: 12586
// Name: CheckpointShareCardContext
// Dependencies: [19, 6161, 6159, 2]

// Module 12585 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6159 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6161 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
