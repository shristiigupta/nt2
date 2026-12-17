import React, { useEffect } from "react";
import "./ResidentialArrangements.css";
import { incrementVisit } from "./visitTracker";
import { logVisitor } from "./visitorLogger";

const searchUrl = (query) =>
  `https://www.google.com/search?q=${encodeURIComponent(query)}`;

const mapsUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

function LinkButton({ href, children }) {
  return (
    <a
      className="residential-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="external-mark" aria-hidden="true">↗</span>
    </a>
  );
}

function ServiceCard({ number, title, description, children, className = "" }) {
  return (
    <section className={`service-card ${className}`}>
      <div className="service-card-heading">
        <span className="service-number">{number}.</span>
        <h2>{title}</h2>
      </div>
      <div className="service-card-content">
        <p>{description}</p>
        <div className="service-links">{children}</div>
      </div>
    </section>
  );
}

function ResidentialArrangements() {
  useEffect(() => {
    document.title = "Stay, Food & Travel Help | Santulan Holistic Solutions";
  }, []);

  useEffect(() => {
    logVisitor("Stay, Food & Travel Help");
    incrementVisit("Stay, Food & Travel Help");
  }, []);

  const center = "Santulan Holistic Solutions and Neurotherapy Center, Sector 16, Vasundhara, Ghaziabad";

  return (
    <main className="residential-page">
      <header className="residential-header">
        <h1>Stay, Food &amp; Travel Help</h1>
        <p className="residential-subtitle">For Outstation Patients</p>
      </header>

      <section className="helpful-tip" aria-label="Helpful tip">
        <div className="tip-icon" aria-hidden="true">i</div>
        <div>
          <h2>Helpful Tip</h2>
          <p>
            When searching for a room, hotel or food service, enter
            <strong> “Sector 16A, Vasundhara, Ghaziabad” </strong>
            in the app or website. This can help you find options closer to our centre.
          </p>
        </div>
      </section>

      <p className="intro-text">
        If you are visiting us from outside Ghaziabad, the links below may help
        you find a place to stay, arrange daily food and plan local travel.
      </p>

      <div className="service-list">
        <ServiceCard
          number="1"
          title="Stay for a Few Days (1 to 14 Days)"
          description="Explore hotels and short-stay rooms in and around Vasundhara, Ghaziabad."
        >
          <LinkButton href={mapsUrl("Hotels near Sector 16A Vasundhara Ghaziabad")}>Nearby Hotels</LinkButton>
          <LinkButton href={searchUrl("OYO rooms near Sector 16A Vasundhara Ghaziabad")}>OYO Rooms</LinkButton>
          <LinkButton href={searchUrl("site:makemytrip.com hotels Vasundhara Ghaziabad")}>MakeMyTrip</LinkButton>
          <LinkButton href={searchUrl("site:goibibo.com hotels Vasundhara Ghaziabad")}>Goibibo</LinkButton>
          <LinkButton href={searchUrl("Airbnb stays Vasundhara Ghaziabad")}>Airbnb</LinkButton>
        </ServiceCard>

        <ServiceCard
          number="2"
          title="Stay for a Long Time (15 Days or More)"
          description="For a longer visit, you may explore PGs, rented rooms, dharamshalas and home stays."
        >
          <LinkButton href={mapsUrl("PG near Sector 16A Vasundhara Ghaziabad")}>PGs</LinkButton>
          <LinkButton href={mapsUrl("Dharamshala near Vasundhara Ghaziabad")}>Dharamshalas</LinkButton>
          <LinkButton href={mapsUrl("Home stay near Vasundhara Ghaziabad")}>Home Stays</LinkButton>
          <LinkButton href={searchUrl("OLX rooms for rent PG Vasundhara Ghaziabad")}>OLX</LinkButton>
          <LinkButton href={searchUrl("Facebook Marketplace rooms for rent Vasundhara Ghaziabad")}>Facebook Marketplace</LinkButton>
          <LinkButton href={searchUrl("NoBroker PG rooms for rent Vasundhara Ghaziabad")}>NoBroker</LinkButton>
          <LinkButton href={searchUrl("MagicBricks PG rooms for rent Vasundhara Ghaziabad")}>MagicBricks</LinkButton>
          <LinkButton href={searchUrl("99acres rooms for rent PG Vasundhara Ghaziabad")}>99acres</LinkButton>
          <LinkButton href={searchUrl("ZoloStays Ghaziabad Vasundhara")}>ZoloStays</LinkButton>
        </ServiceCard>

        <ServiceCard
          number="3"
          title="Daily Food & Tiffin"
          description="Find daily meals, home-style food and tiffin services near the centre."
        >
          <LinkButton href={mapsUrl("Tiffin service near Sector 16A Vasundhara Ghaziabad")}>Local Tiffin Services</LinkButton>
          <LinkButton href={searchUrl("Swiggy order food Vasundhara Ghaziabad")}>Swiggy</LinkButton>
          <LinkButton href={searchUrl("Zomato order food Vasundhara Ghaziabad")}>Zomato</LinkButton>
          <LinkButton href={mapsUrl("Home cooked food and nearby kitchens near Sector 16A Vasundhara Ghaziabad")}>Nearby Kitchens</LinkButton>
        </ServiceCard>

        <ServiceCard
          number="4"
          title="Local Travel (Auto, Cab, Metro)"
          description="Use these links to arrange local transport and find routes to the centre."
        >
          <LinkButton href="https://www.uber.com/in/en/">Uber</LinkButton>
          <LinkButton href="https://www.olacabs.com/">Ola</LinkButton>
          <LinkButton href={mapsUrl("Metro stations and auto stands near Sector 16A Vasundhara Ghaziabad")}>Metro &amp; Auto Info</LinkButton>
          <LinkButton href={mapsUrl(center)}>Centre Map Location</LinkButton>
        </ServiceCard>
      </div>

      <aside className="disclaimer-note">
        <h2>Disclaimer Note</h2>
        <p>
          The services and websites listed on this page are provided by external
          businesses. <strong>Santulan Holistic Solutions does not own, operate
          or manage these services.</strong> Please check the latest prices,
          availability, reviews and safety details directly with the service
          provider before making any booking or payment.
        </p>
      </aside>
    </main>
  );
}

export default ResidentialArrangements;
