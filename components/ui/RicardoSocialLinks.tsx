import { site } from "@/lib/data/site";

type RicardoSocialLinksProps = {
  className?: string;
};

export default function RicardoSocialLinks({ className = "" }: RicardoSocialLinksProps) {
  return (
    <div className={`profile-contact-links${className ? ` ${className}` : ""}`}>
      <a href={site.social.github} target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
      <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
      <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">
        Instagram
      </a>
      <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">
        Facebook
      </a>
    </div>
  );
}
