import { wire } from "./server/client/app";

wire(document, (url: string, init?: RequestInit): Promise<Response> => fetch(url, init)).catch(
	(error: unknown): void => {
		document.body.textContent = "Page couldn't start: " + String(error);
	},
);
