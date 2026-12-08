import "./style.css";
import { startAnalytics } from "./analytics";
import { startGame } from "./game";
import { fitToViewport } from "./viewport";

fitToViewport();
startGame(); // first, so the address bar names the game being played before the first page view is counted
startAnalytics();
