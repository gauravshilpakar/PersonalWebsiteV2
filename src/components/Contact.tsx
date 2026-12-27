import {
	faFacebook,
	faGithub,
	faInstagram,
	faLinkedin,
	faTwitter,
	type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import socialLinks from "../../public/assets/data/socialLinks.json";

const iconMap: { [key: string]: IconDefinition } = {
	faFacebook,
	faTwitter,
	faLinkedin,
	faGithub,
	faInstagram,
};

export default function Contact() {
	return (
		<section className="section" id="contact">
			<h2 className="section-title">Contact</h2>
			<p className="text-lg">Send me an email, or find me online.</p>
			<a
				href="mailto:gaurav.shilpakar@gmail.com"
				className="text-link mt-2 inline-block py-2 font-mono text-[clamp(1rem,4.5vw,1.875rem)]"
			>
				gaurav.shilpakar@gmail.com
			</a>
			<ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
				{socialLinks.map((social) => (
					<li key={social.title}>
						<a
							href={social.url}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 py-3 hover:text-accent"
						>
							<FontAwesomeIcon icon={iconMap[social.icon]} />
							{social.title}
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}
