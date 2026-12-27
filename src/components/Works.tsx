import works from "../../public/assets/data/works.json";

export default function Works() {
	const sorted = [...works].sort((a, b) => Number(b.date) - Number(a.date));

	return (
		<section className="section" id="works">
			<h2 className="section-title">Projects</h2>
			<ul className="grid gap-x-16 gap-y-12 md:grid-cols-2">
				{sorted.map((work) => (
					<li key={work.id}>
						<h3 className="font-mono text-xl font-bold">
							{work.title}
						</h3>
						<p className="text-muted">{work.date}</p>
						<p className="mt-3 text-lg">{work.description}</p>
						<p className="mt-3 text-accent">{work.techstack}</p>
						<div className="mt-2 flex gap-6">
							{work.link && (
								<a
									href={work.link}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${work.linkLabel} for ${work.title}`}
									className="text-link py-2"
								>
									{work.linkLabel}
								</a>
							)}
							{work.github && (
								<a
									href={work.github}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`GitHub repository for ${work.title}`}
									className="text-link py-2"
								>
									GitHub
								</a>
							)}
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
