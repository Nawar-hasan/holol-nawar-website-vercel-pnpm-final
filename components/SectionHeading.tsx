interface Props {
  label: string;
  title: string;
  description?: string;
  align?: "center" | "start";
}

export default function SectionHeading({ label, title, description, align = "start" }: Props) {
  return (
    <div className={`section-heading ${align === "center" ? "center" : ""}`}>
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
