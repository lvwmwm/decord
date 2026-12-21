// Module ID: 13009
// Function ID: 13010
// Name: CheckpointShareCardContext
// Dependencies: [19, 6265, 6263, 2]

// Module 13009 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6263 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6265 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
