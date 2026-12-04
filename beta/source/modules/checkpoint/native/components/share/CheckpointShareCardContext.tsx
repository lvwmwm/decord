// Module ID: 12710
// Function ID: 12711
// Name: CheckpointShareCardContext
// Dependencies: [19, 6480, 6478, 2]

// Module 12710 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6478 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6480 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
