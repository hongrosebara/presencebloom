export default function SplitContentBand({
  as: Tag = "section",
  id,
  className = "",
  primaryClassName = "",
  secondaryClassName = "",
  columns = "1fr 1fr",
  primaryWidth,
  primary,
  secondary,
}) {
  const style = {
    "--split-content-columns": columns,
    ...(primaryWidth ? { "--split-content-primary-width": primaryWidth } : {}),
  };

  return (
    <Tag id={id} className={`split-content-band${className ? ` ${className}` : ""}`} style={style}>
      <div className={`split-content-band__primary${primaryClassName ? ` ${primaryClassName}` : ""}`}>{primary}</div>
      <div className={`split-content-band__secondary${secondaryClassName ? ` ${secondaryClassName}` : ""}`}>{secondary}</div>
    </Tag>
  );
}
