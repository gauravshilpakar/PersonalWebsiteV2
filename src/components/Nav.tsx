"use client";

import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

const items = [
	{ label: "About", href: "#about_me" },
	{ label: "Experience", href: "#experience" },
	{ label: "Projects", href: "#works" },
	{ label: "Photos", href: "#beyond" },
	{ label: "Contact", href: "#contact" },
	{ label: "Resume", href: "/assets/resume.pdf" },
];

export default function Nav() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<header className="sticky top-(--frame) z-40 border-b border-line bg-background">
			<nav
				aria-label="Main"
				className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 font-mono md:px-10"
				onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
			>
				<a
					href="#top"
					className="flex h-16 items-center font-bold hover:text-accent"
					onClick={() => setIsOpen(false)}
				>
					Gaurav Shilpakar
				</a>
				<button
					type="button"
					className="-mr-3 flex size-12 cursor-pointer items-center justify-center text-2xl lg:hidden"
					onClick={() => setIsOpen(!isOpen)}
					aria-label={isOpen ? "Close menu" : "Open menu"}
					aria-expanded={isOpen}
					aria-controls="nav-menu"
				>
					<FontAwesomeIcon icon={isOpen ? faXmark : faBars} />
				</button>
				<ul
					id="nav-menu"
					className={`${isOpen ? "block" : "hidden"} w-full pb-4 lg:flex lg:w-auto lg:gap-6 lg:pb-0`}
				>
					{items.map(({ label, href }) => {
						const isFile = !href.startsWith("#");
						return (
							<li key={label}>
								<a
									className="block py-3 hover:text-accent"
									href={href}
									target={isFile ? "_blank" : undefined}
									rel={isFile ? "noopener noreferrer" : undefined}
									onClick={() => setIsOpen(false)}
								>
									{label}
								</a>
							</li>
						);
					})}
				</ul>
			</nav>
		</header>
	);
}
