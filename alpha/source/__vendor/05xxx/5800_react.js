// Module ID: 5800
// Function ID: 5801
// Name: react
// Dependencies: [19]

// Module 5800 (react)
import react from "react" /* 19 */;

const createContext = react.createContext;
const context = createContext(null);

export const PortalStateContext = context;
export const PortalDispatchContext = createContext(null);
