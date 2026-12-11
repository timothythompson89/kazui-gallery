import { dotnet } from "./_framework/dotnet.js";

// ?page=Table opens the Gallery at that page, as KAZUI_PAGE does on the desktop.
const page = new URLSearchParams(location.search).get("page");
const builder = page ? dotnet.withEnvironmentVariable("KAZUI_PAGE", page) : dotnet;

// Main returns once the page has the app; the runtime stays to run it.
const runtime = await builder.create();
await runtime.runMain();
