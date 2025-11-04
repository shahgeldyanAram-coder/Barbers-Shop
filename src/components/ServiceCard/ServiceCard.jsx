import { useState } from "react";
import "./ServiceCard.css";

export function ServiceCard(props) {
    return (
        <div className="service-card">
            <div className="service-icon">{props.icon}</div>
            <h3 className="service-name">{props.name}</h3>
            <p className="service-description">{props.description}</p>
            <div className="service-info">
                <span className="service-duration">{props.duration}</span>
                <span className="service-price">{props.price}</span>
            </div>
        </div>
    );
}
