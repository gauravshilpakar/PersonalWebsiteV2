import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { IBM_Plex_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

// The stylesheet is imported above so server-rendered icons are sized on first paint.
config.autoAddCss = false;

const plexSans = IBM_Plex_Sans({
	variable: "--font-plex-sans",
	subsets: ["latin"],
});

const spaceMono = Space_Mono({
	variable: "--font-space-mono",
	subsets: ["latin"],
	weight: ["400", "700"],
});

const title = "Gaurav Shilpakar, Software Developer";
const description =
	"Gaurav Shilpakar is a full stack software developer at MetLife in Cary, North Carolina, working with Spring Boot, React and Azure.";

// The preview image comes from opengraph-image.jpg in this folder.
export const metadata: Metadata = {
	// The apex domain redirects to www.
	metadataBase: new URL("https://www.gauravshilpakar.com"),
	title,
	description,
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		url: "/",
		siteName: "Gaurav Shilpakar",
		title,
		description,
		locale: "en_US",
	},
	twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${plexSans.variable} ${spaceMono.variable}`}
		>
			<body className="antialiased">
				{children}
				<Analytics />
			</body>
		</html>
	);
}
