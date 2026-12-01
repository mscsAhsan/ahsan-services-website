// Section heading. `kicker` is optional context shown above the title.
export default function SectionHead({ kicker, title, sub, center = false, as: H = "h2", id }) {
  return (
    <div className={`sec-head ${center ? "center" : ""}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <H className="h2" id={id}>{title}</H>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}
