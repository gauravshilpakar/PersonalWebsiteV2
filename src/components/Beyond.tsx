"use client";

import { faChevronLeft, faChevronRight, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const images = [
	{ file: "IMG_3737.jpg", width: 1333, height: 2000, alt: "Mountain range behind a lake at dusk" },
	{ file: "IMG_1094.jpg", width: 2000, height: 1125, alt: "White dog lying down with a red tika on its forehead" },
	{ file: "IMG_9144.jpg", width: 1333, height: 2000, alt: "Cars passing a red-lit building at night" },
	{ file: "IMG_2624.jpg", width: 1600, height: 2000, alt: "Yellow and red flags flying in front of a stupa" },
	{ file: "IMG_7480.jpg", width: 1333, height: 2000, alt: "Plane flying over a long straight walkway" },
	{ file: "IMG_2661.jpg", width: 2000, height: 1250, alt: "One white pigeon in a crowd of grey ones" },
	{ file: "IMG_3424.jpg", width: 1333, height: 2000, alt: "Smiling child in red dress and gold jewelry" },
	{ file: "IMG_2679.jpg", width: 1333, height: 2000, alt: "Stupa seen through a narrow alley" },
	{ file: "IMG_2344-2.jpg", width: 2000, height: 1333, alt: "Wide city road with light traffic, seen from above" },
	{ file: "IMG_7902.jpg", width: 1333, height: 2000, alt: "Man standing still as people walk past him" },
	{ file: "IMG_8847.jpg", width: 1333, height: 2000, alt: "Person holding their hair against a motion-blurred background" },
	{ file: "IMG_4541.jpg", width: 1500, height: 2000, alt: "Dancer in a red mask and ornate headdress in a crowd" },
];

const controlClass =
	"flex size-12 cursor-pointer items-center justify-center text-2xl hover:text-accent";

export default function Beyond() {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [index, setIndex] = useState<number | null>(null);
	const isOpen = index !== null;
	const photo = isOpen ? images[index] : null;
	// Largest uncropped width that leaves 5rem of height for the controls
	const photoWidth = photo
		? `min(100vw, (100dvh - 5rem) * ${photo.width / photo.height})`
		: undefined;

	function open(i: number) {
		setIndex(i);
		dialogRef.current?.showModal();
	}

	function step(by: number) {
		setIndex((i) => (i === null ? i : (i + by + images.length) % images.length));
	}

	useEffect(() => {
		if (!isOpen) return;

		// On window because Safari does not focus a button when it is clicked
		function onKeyDown(e: KeyboardEvent) {
			if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
			if (e.key === "ArrowLeft") step(-1);
			if (e.key === "ArrowRight") step(1);
		}

		const root = document.documentElement;
		const previousOverflow = root.style.overflow;
		root.style.overflow = "hidden";
		window.addEventListener("keydown", onKeyDown);
		return () => {
			root.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [isOpen]);

	return (
		<section className="section" id="beyond">
			<h2 className="section-title">Photos</h2>
			<p className="-mt-4 mb-8 max-w-xl text-lg md:-mt-6 md:mb-12">
				When I&apos;m not at the computer working on a project,
				I&apos;m probably behind a camera.
			</p>
			<div className="columns-2 gap-2 md:columns-3 md:gap-4">
				{images.map(({ file, width, height, alt }, i) => (
					<button
						key={file}
						type="button"
						className="mb-2 block w-full cursor-pointer break-inside-avoid md:mb-4"
						onClick={() => open(i)}
						aria-label={`Enlarge photo: ${alt}`}
					>
						<Image
							src={`/assets/img/${file}`}
							alt={alt}
							width={width}
							height={height}
							sizes="(min-width: 768px) 33vw, 50vw"
							className="h-auto w-full"
						/>
					</button>
				))}
			</div>
			<dialog
				ref={dialogRef}
				aria-label="Photo viewer"
				className="fixed inset-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-black/95 text-foreground open:flex"
				onClose={() => setIndex(null)}
				onClick={(e) => {
					if (!(e.target as Element).closest("img, button")) e.currentTarget.close();
				}}
			>
				<div aria-live="polite" className="flex min-h-0 flex-1 items-center justify-center">
					{photo && (
						<Image
							key={photo.file}
							src={`/assets/img/${photo.file}`}
							alt={photo.alt}
							width={photo.width}
							height={photo.height}
							quality={90}
							sizes={photoWidth}
							style={{ width: photoWidth }}
							className="h-auto object-contain"
						/>
					)}
				</div>
				<div className="flex h-20 shrink-0 items-center gap-4 px-5">
					<button
						type="button"
						className={`${controlClass} mr-auto`}
						onClick={() => dialogRef.current?.close()}
						aria-label="Close photo"
					>
						<FontAwesomeIcon icon={faXmark} />
					</button>
					<button
						type="button"
						className={controlClass}
						onClick={() => step(-1)}
						aria-label="Previous photo"
					>
						<FontAwesomeIcon icon={faChevronLeft} />
					</button>
					<button
						type="button"
						className={controlClass}
						onClick={() => step(1)}
						aria-label="Next photo"
					>
						<FontAwesomeIcon icon={faChevronRight} />
					</button>
				</div>
			</dialog>
		</section>
	);
}
