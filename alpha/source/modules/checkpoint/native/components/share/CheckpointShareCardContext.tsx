// Module ID: 12645
// Function ID: 12646
// Name: CheckpointShareCardContext
// Dependencies: [19, 6198, 6196, 2]

// Module 12645 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6196 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6198 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
