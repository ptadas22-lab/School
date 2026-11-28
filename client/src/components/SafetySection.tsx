import { useState } from "react";
import { ExternalLink, Phone, ShieldCheck } from "lucide-react";

const support = [
  {
    country: "India",
    emergency: "112",
    emergencyTel: "112",
    child: "1098",
    childTel: "1098",
    childName: "Child Helpline · children in distress",
    emergencySource: "https://112.gov.in/",
    childSource: "https://wcd.gov.in/child/child-helpline",
  },
  {
    country: "United Kingdom",
    emergency: "999 or 112",
    emergencyTel: "999",
    child: "0800 1111",
    childTel: "08001111",
    childName: "Childline · support for children and young people",
    emergencySource:
      "https://www.gov.uk/guidance/get-urgent-help-and-report-a-crime-homes-for-ukraine",
    childSource:
      "https://www.childline.org.uk/get-support/contacting-childline/",
  },
  {
    country: "United States",
    emergency: "911",
    emergencyTel: "911",
    child: "1-800-422-4453",
    childTel: "+18004224453",
    childName: "Childhelp · child abuse and neglect support",
    emergencySource: "https://www.911.gov/calling-911/",
    childSource: "https://childhelphotline.org/",
  },
];

export default function SafetySection() {
  const [country, setCountry] = useState("all");
  const shown = support.filter(
    item => country === "all" || item.country === country
  );
  return (
    <section
      id="safety"
      className="safety-section section-wrap"
      aria-labelledby="safety-title"
    >
      <div className="safety-card">
        <span className="safety-icon">
          <ShieldCheck size={26} />
        </span>
        <div className="safety-copy">
          <span className="hope-eyebrow">CARE, WITH CLARITY</span>
          <h2 id="safety-title">Here for wellbeing. Not medical advice.</h2>
          <p>
            HopeHeart is a wellbeing tool, not medical advice. It doesn’t
            diagnose or treat conditions, and it can’t replace professional
            care. For immediate danger, call the emergency number for the
            country you are in.
          </p>
          <div className="support-heading">
            <label htmlFor="support-country">Safety & child support</label>
            <select
              id="support-country"
              value={country}
              onChange={event => setCountry(event.target.value)}
            >
              <option value="all">View all listed countries</option>
              {support.map(item => (
                <option key={item.country}>{item.country}</option>
              ))}
            </select>
          </div>
          <p className="support-country-note">
            These numbers apply in the country shown. Choose where you are, not
            where you’re from.
          </p>
          <div className="support-list">
            {shown.map(item => (
              <div className="support-country" key={item.country}>
                <strong>{item.country}</strong>
                <div className="support-numbers">
                  <div>
                    <span>Emergency</span>
                    <a href={`tel:${item.emergencyTel}`}>
                      <Phone size={12} />
                      {item.emergency}
                    </a>
                    <a
                      className="support-source"
                      href={item.emergencySource}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Official info <ExternalLink size={10} />
                    </a>
                  </div>
                  <div>
                    <span>{item.childName}</span>
                    <a href={`tel:${item.childTel}`}>
                      <Phone size={12} />
                      {item.child}
                    </a>
                    <a
                      className="support-source"
                      href={item.childSource}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Service details <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="support-other">
            Elsewhere?{" "}
            <a
              href="https://childhelplineinternational.org/members/helplines/"
              target="_blank"
              rel="noreferrer"
            >
              Find a local child helpline
            </a>
            . Child helplines are not a substitute for emergency services.
          </p>
        </div>
      </div>
    </section>
  );
}
