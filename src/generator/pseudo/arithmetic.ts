import { calciumGenerator } from "../calcium";
import "../calcium/arithmetic"; // required. Otherwise, calcium_arithmetic was undefined.

calciumGenerator.forBlock["pseudo_arithmetic"] = calciumGenerator.forBlock["calcium_arithmetic"];
