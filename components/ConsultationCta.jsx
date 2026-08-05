import { FiArrowRight } from "react-icons/fi";
import { DISCOVERY_CALL_URL } from "../lib/site";

export default function ConsultationCta({
  id,
  description,
  buttonLabel = "Book a free discovery call",
  href = DISCOVERY_CALL_URL,
  note,
}) {
  return (
    <section className="consultation-cta consultation-cta--band case-study-cta" id={id}>
      <div className="layout-container consultation-cta__inner consultation-cta__inner--band">
        <h2>Ready to grow<br />your <em>presence?</em></h2>
        <p>{description}</p>
        <div className="consultation-cta__action">
          <a className="button button--acid" href={href}>{buttonLabel} <FiArrowRight /></a>
          {note && <small>{note}</small>}
        </div>
      </div>
    </section>
  );
}
