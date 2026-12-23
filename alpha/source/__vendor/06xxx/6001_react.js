// Module ID: 6001
// Function ID: 6002
// Name: react
// Dependencies: [19]

// Module 6001 (react)
import react from "react" /* 19 */;

const createContext = react.createContext;
const context = createContext(null);

export const PortalStateContext = context;
export const PortalDispatchContext = createContext(null);
