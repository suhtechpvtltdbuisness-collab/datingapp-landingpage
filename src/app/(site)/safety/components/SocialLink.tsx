interface Props {
  href: string | null | undefined;
  children: React.ReactNode;
  className?: string;
  label?: string;
}

/** External link that renders as inactive text until its URL is configured, so we never ship a made-up address. */
export default function SocialLink({ href, children, className = "", label }: Props) {
  if (!href) {
    return (
      <span className={`cursor-default ${className}`} title="Link coming soon" aria-label={label && `${label} (coming soon)`} role={label && "img"}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={`rounded transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current ${className}`}>
      {children}
    </a>
  );
}
