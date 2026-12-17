
import React, { useEffect } from "react";
import "./ResidentialArrangements.css";
import { incrementVisit } from "./visitTracker";
import { logVisitor } from "./visitorLogger";

const center =
    "Santulan Holistic Solutions and Neurotherapy Center, Sector 16, Vasundhara, Ghaziabad";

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

function ServiceCard({ number, title, description, children }) {
    return (
        <section className="service-card">
            <div className="service-card-heading">
                <span className="service-number">{number}.</span>
                <h2>{title}</h2>
            </div>

            <div className="service-card-content">
                <p>{description}</p>
                <div className="service-links">
                    {children}
                </div>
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

    return (
        <main className="residential-page">

            <header className="residential-header">
                <h1>Stay, Food &amp; Travel Help</h1>
                <p className="residential-subtitle">
                    For Outstation Patients
                </p>
            </header>

            {/* Disclaimer */}
<aside className="disclaimer-note">
    <p>
        <span className="note">Note:</span> These services are external
        and are <span className="note">NOT MANAGED</span> by Santulan
        Holistic Solutions. Patients may choose the services as per
        their requirements.
    </p>

    <p>
        When searching for a room, hotel or food service, enter
        <strong> "Sector 16A, Vasundhara, Ghaziabad" </strong>
        in the app or website. This can help you find options closer
        to our centre.
    </p>
</aside>

            <p className="intro-text">
                Patients coming from far locations may require accommodation,
                daily food and local travel assistance. The links below may help
                you explore nearby options during your visit.
            </p>

            <div className="service-list">

                {/* 1. Short-term accommodation */}
                <ServiceCard
                    number="1"
                    title="Stay for a Few Days (1 to 14 Days)"
                    description="Options for patients who need accommodation for a short visit."
                >
                    <LinkButton href="https://www.google.com/maps/search/Hotels/@28.6540037,77.3439707,14.24z/data=!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D">
                        Nearby Hotels
                    </LinkButton>

                    <LinkButton href="https://www.oyorooms.com/">
                        OYO Rooms
                    </LinkButton>

                    <LinkButton href="https://www.makemytrip.com/">
                        MakeMyTrip
                    </LinkButton>

                    <LinkButton href="https://www.goibibo.com/">
                        Goibibo
                    </LinkButton>

                    <LinkButton href="https://www.airbnb.co.in/">
                        Airbnb
                    </LinkButton>

                    <LinkButton href="https://www.google.com/maps/search/Dormitory/@28.6623722,77.3502921,15.26z/data=!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D">
                        Dormitory
                    </LinkButton>
                </ServiceCard>

                {/* 2. Long-term accommodation */}
                <ServiceCard
                    number="2"
                    title="Stay for a Long Time (15 Days or More)"
                    description="Options for patients who need a longer stay, including PGs, shared rooms and home stays."
                >
                    <LinkButton href="https://www.google.com/maps/search/PGs/@28.6599895,77.3540476,15.97z/data=!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D">
                        PGs
                    </LinkButton>

                    <LinkButton href="https://www.google.com/maps/search/Dharamshalas/@28.6594761,77.2757304,12z/data=!3m1!4b1!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D">
                        Dharamshalas
                    </LinkButton>

                    <LinkButton href="https://www.google.com/maps/search/Home+Stay/@28.6637625,77.3169925,14z/data=!3m1!4b1!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D">
                        Home Stays
                    </LinkButton>

                    <LinkButton href="https://www.olx.in/">
                        OLX
                    </LinkButton>

                    <LinkButton href="https://www.facebook.com/marketplace/">
                        Facebook Marketplace
                    </LinkButton>

                    <LinkButton href="https://www.nobroker.in/">
                        NoBroker
                    </LinkButton>

                    <LinkButton href="https://www.magicbricks.com/">
                        MagicBricks
                    </LinkButton>

                    <LinkButton href="https://www.99acres.com/">
                        99acres
                    </LinkButton>

                    <LinkButton href="https://zolostays.com/">
                        ZoloStays
                    </LinkButton>
                </ServiceCard>

                {/* 3. Food */}
                <ServiceCard
                    number="3"
                    title="Daily Food & Tiffin"
                    description="Options for daily meals, tiffin services and food delivery."
                >
                    <LinkButton href="https://www.google.com/maps/search/home+cooked+food+near+santulan+holistic+solutions+vasundhara+ghaziabad/@28.6491769,77.3664843,14.92z?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D">
                        Tiffin / Food Services
                    </LinkButton>

                    <LinkButton href="https://www.swiggy.com/">
                        Swiggy
                    </LinkButton>

                    <LinkButton href="https://www.zomato.com/ncr">
                        Zomato
                    </LinkButton>

                    <LinkButton href={mapsUrl("Nearby kitchens and food services near Sector 16A, Vasundhara, Ghaziabad")}>
                        Nearby Kitchens
                    </LinkButton>
                </ServiceCard>

                {/* 4. Local transport */}
                <ServiceCard
                    number="4"
                    title="Local Travel (Auto, Cab, Metro)"
                    description="Useful links for local cabs, autos and finding your way around the area."
                >
                    <LinkButton href="https://www.uber.com/in/en/">
                        Uber
                    </LinkButton>

                    <LinkButton href="https://www.olacabs.com/">
                        Ola
                    </LinkButton>

                    <LinkButton href="https://www.google.com/maps/search/Taxi+near+Santulan+Holistic+Solutions+Ghaziabad/">
                        Nearby Transport / Commute Assistance
                    </LinkButton>

                    <LinkButton href={mapsUrl("Metro stations and auto stands near Sector 16A, Vasundhara, Ghaziabad")}>
                        Metro &amp; Auto Info
                    </LinkButton>

                    <LinkButton href={mapsUrl(center)}>
                        Centre Map Location
                    </LinkButton>
                </ServiceCard>

            </div>

            {/* Helpful Tip */}
            <section className="helpful-tip" aria-label="Helpful tip">
                <div className="tip-icon" aria-hidden="true">i</div>

                <div>
                    <h2>Helpful Tip</h2>
                    <p>
                        When searching for a room, hotel or food service, enter
                        <strong> "Sector 16A, Vasundhara, Ghaziabad" </strong>
                        in the app or website. This can help you find options
                        closer to our centre.
                    </p>
                </div>
            </section>

        </main>
    );
}

export default ResidentialArrangements;
