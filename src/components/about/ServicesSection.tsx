import { AboutSection } from "@/components/about/AboutSection";
import { SERVICES } from "@/content/about";

export const ServicesSection = () => (
  <AboutSection title={SERVICES.title}>
    <div className="grid sm:grid-cols-2 sm:gap-x-9">
      {SERVICES.columns.map((services) => (
        <ul key={services[0]}>
          {services.map((service) => (
            <li key={service} className="border-b border-line pt-3 pb-3.25 text-list">
              {service}
            </li>
          ))}
        </ul>
      ))}
    </div>
  </AboutSection>
);
