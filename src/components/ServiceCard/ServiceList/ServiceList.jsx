import { ServiceCard } from "../ServiceCard";
import { services } from "../../../data/services";
import "./ServiceList.css";

export function ServiceList() {
    return (
        <section className="service-list">
            {services.map((service, index) => (
                <ServiceCard key={index} {...service} />
            ))}
        </section>
    );
}