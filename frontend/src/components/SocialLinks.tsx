import { contactDetails } from "../data/contact";
import { Icon, type IconName } from "./Icon";

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  const profiles: { name: string; icon: IconName; url: string; description: string }[] = [
    {
      name: "Instagram",
      icon: "instagram",
      url: contactDetails.instagram,
      description: "@amir.editor12",
    },
    {
      name: "TikTok",
      icon: "tiktok",
      url: contactDetails.tiktok,
      description: "@amirdt.edits",
    },
    {
      name: "LinkedIn",
      icon: "linkedin",
      url: contactDetails.linkedin,
      description: "Let’s connect and talk creative work.",
    },
  ];
  const connected = profiles.filter((profile) => profile.url);
  if (!connected.length) return null;

  return (
    <div
      className={compact ? "social-links-compact" : "contact-social-links"}
      aria-label="Amir Dedefo’s social profiles"
    >
      {connected.map((profile) => (
        <a
          key={profile.name}
          className="social-profile"
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Amir Dedefo on ${profile.name} (opens in a new tab)`}
        >
          <span className="social-profile-icon">
            <Icon name={profile.icon} />
          </span>
          {!compact && (
            <span className="social-profile-text">
              <strong>{profile.name}</strong>
              <span>{profile.description}</span>
            </span>
          )}
          {!compact && <Icon name="diagonal" />}
        </a>
      ))}
    </div>
  );
}
