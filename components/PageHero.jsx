export default function PageHero({
  as: Tag = "section",
  className = "",
  innerClassName = "",
  backdrop = null,
  children,
}) {
  return (
    <Tag className={`page-hero${className ? ` ${className}` : ""}`}>
      {backdrop}
      <div className={`layout-container page-hero__inner${innerClassName ? ` ${innerClassName}` : ""}`}>
        {children}
      </div>
    </Tag>
  );
}
