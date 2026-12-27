import Image from "next/image";

export default function About() {
	return (
		<section className="section md:pt-16" id="about_me">
			<div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
				<div>
					<h1 className="mb-8 font-mono text-[clamp(2.25rem,5.5vw,4.25rem)] leading-tight font-bold">
						Hello, <br />
						I&apos;m Gaurav Shilpakar.
					</h1>
					<p className="text-lg md:text-xl">
						I&apos;m a computer engineer who loves design and
						automation. At MetLife I work on both sides of the
						stack, from Spring Boot APIs to React interfaces.
					</p>
					<h2 className="mt-10 mb-4 font-mono text-xl font-bold">
						Education
					</h2>
					<ul className="space-y-4">
						<li>
							<p className="font-semibold">
								Master&apos;s in Information Technology
							</p>
							<p className="text-muted">
								University of the Cumberlands, Kentucky
							</p>
						</li>
						<li>
							<p className="font-semibold">
								Bachelor&apos;s in Computer Engineering
							</p>
							<p className="text-muted">
								Texas Tech University, Texas
							</p>
						</li>
					</ul>
				</div>
				<Image
					src="/assets/images/IMG_2792.jpg"
					alt="Gaurav standing on a cliff above a horseshoe-shaped bend in a river"
					width={1669}
					height={2000}
					preload
					sizes="(min-width: 768px) 50vw, 100vw"
					className="h-auto w-full"
				/>
			</div>
		</section>
	);
}
