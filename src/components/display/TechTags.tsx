import type { TechTagProps } from "../../propTypes/techTagProps.ts";

function TechTags({
  tags,
  className = "",
}: {
  tags: TechTagProps[];
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag.name}
          className={`px-[9px] py-[5px] text-xs outline outline-(length:--hair) ${
            tag.highlight ? "text-ink outline-edge" : "text-soft outline-rule"
          }`}
        >
          {tag.name}
        </li>
      ))}
    </ul>
  );
}

export default TechTags;
