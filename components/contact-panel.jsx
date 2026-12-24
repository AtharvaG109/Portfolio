import { ContactInterestForm } from "@/components/contact-interest-form";
import { contactConfig, contactProcess, siteConfig } from "@/lib/site-data";

export function ContactPanel() {
  return (
    <div className="wrap contact">
      <ContactInterestForm />

      <aside className="flow">
        <h2>Useful conversations start with context.</h2>
        <p>{contactConfig.intro}</p>
        {contactProcess.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
        <p>{contactConfig.privacyNote}</p>
        <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="more">
          Open LinkedIn
        </a>
      </aside>
    </div>
  );
}
