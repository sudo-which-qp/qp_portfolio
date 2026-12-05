import { StrictMode } from "react";
import {
	Links,
	type LinksFunction,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from "react-router";
import favicon from "@/assets/qp.jpg";
import { Provider } from "@/components/ui/provider";

export const links: LinksFunction = () => [
	{ rel: "icon", type: "image/jpeg", href: favicon },
	{ rel: "preconnect", href: "https://fonts.googleapis.com" },
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous",
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap",
	},
];

export default function Root() {
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
			</head>
			<body>
				<StrictMode>
					<Provider>
						<Outlet />
					</Provider>
				</StrictMode>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}
