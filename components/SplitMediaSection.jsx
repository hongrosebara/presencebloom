export default function SplitMediaSection({
  as: Tag = "section",
  id,
  className = "",
  contentClassName = "",
  mediaClassName = "",
  columns = "1fr 1fr",
  contentWidth,
  fullBleed = false,
  mediaFirst = false,
  image,
  imagePosition,
  imageAlt = "",
  children,
}) {
  const sectionStyle = {
    "--split-media-columns": columns,
    ...(contentWidth ? { "--split-media-content-width": contentWidth } : {}),
  };
  const mediaStyle = {
    ...(image ? { backgroundImage: `url("${image}")` } : {}),
    ...(imagePosition ? { backgroundPosition: imagePosition } : {}),
  };
  const content = (
    <div className={`split-media__content${contentClassName ? ` ${contentClassName}` : ""}`}>
      {children}
    </div>
  );
  const media = (
    <div
      className={`split-media__media${mediaClassName ? ` ${mediaClassName}` : ""}`}
      style={mediaStyle}
      role="img"
      aria-label={imageAlt}
    />
  );

  return (
    <Tag
      id={id}
      className={`split-media${fullBleed ? " split-media--full-bleed" : ""}${className ? ` ${className}` : ""}`}
      style={sectionStyle}
    >
      {mediaFirst ? <>{media}{content}</> : <>{content}{media}</>}
    </Tag>
  );
}
