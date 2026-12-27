import experiences from "../../public/assets/data/experiences.json";

export default function Experience() {
	return (
		<section className="section" id="experience">
			<h2 className="section-title">Experience</h2>
			<ol className="space-y-12">
				{[...experiences].reverse().map((exp) => (
					<li
						key={exp.id}
						className="grid gap-x-10 gap-y-2 md:grid-cols-[13rem_1fr]"
					>
						<p className="text-muted md:pt-1">{exp.date}</p>
						<div className="max-w-2xl">
							<h3 className="font-mono text-xl font-bold md:text-2xl">
								{exp.title}
							</h3>
							<p className="mt-1 font-semibold">{exp.location}</p>
							<p className="mt-3 text-lg">{exp.description}</p>
							{exp.technologies.length > 0 && (
								<p className="mt-3 text-accent">
									{exp.technologies.join(", ")}
								</p>
							)}
						</div>
					</li>
				))}
			</ol>
		</section>
	);
}
