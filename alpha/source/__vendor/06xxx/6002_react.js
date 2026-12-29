// Module ID: 6002
// Function ID: 6003
// Name: react
// Dependencies: [19]

// Module 6002 (react)
import react from "react" /* 19 */;

const createContext = react.createContext;
const context = createContext(null);

export const PortalStateContext = context;
export const PortalDispatchContext = createContext(null);
