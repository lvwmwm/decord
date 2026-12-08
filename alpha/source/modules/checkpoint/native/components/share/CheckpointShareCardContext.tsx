// Module ID: 12559
// Function ID: 12560
// Name: CheckpointShareCardContext
// Dependencies: [19, 6147, 6145, 2]

// Module 12559 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6145 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6147 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
