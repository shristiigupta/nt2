
import React, { useEffect } from "react";
import "./ResidentialArrangements.css";
import { incrementVisit } from "./visitTracker";
import { logVisitor } from "./visitorLogger";

function ResidentialArrangements() {

    useEffect(() => {
        document.title = "Residential Arrangements | Santulan Holistic Solutions";
    }, []);

    useEffect(() => {
        logVisitor("Residential Arrangements");
        incrementVisit("Residential Arrangements");
    }, []);
    return (
        <div className="residential-page">
            <h1>Residential Arrangements</h1>

            <p>
                Patients coming from far locations may require short-term stay nearby. <br />
                Below are nearby options for accommodation and support services. <br /><br />

                <span className="note"> Note: </span> These services are external and are <span className="note">  NOT MANAGED </span> by Santulan Holistic
                Solutions. Patients may choose the services as per their requirements.

            </p>


            <div className="button-row">
                <span className="label">Nearby Accommodation Options: </span>
                <button
                    onClick={() => {
                        window.open(
                            "https://www.google.com/maps/search/Hotels/@28.6540037,77.3439707,14.24z/data=!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D",
                            "_blank"
                        );
                    }}
                >
                    Hotels
                </button>

                <button
                    onClick={() => {
                        window.open(
                            "https://www.google.com/maps/search/PGs/@28.6599895,77.3540476,15.97z/data=!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D",
                            "_blank"
                        );
                    }}
                >
                    PG
                </button>

                <button
                    onClick={() => {
                        window.open(
                            "https://www.google.com/maps/search/Dharamshalas/@28.6594761,77.2757304,12z/data=!3m1!4b1!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D",
                            "_blank"
                        );
                    }}
                >
                    Dharamshalas
                </button>

                <button
                    onClick={() => {
                        window.open(
                            "https://www.google.com/maps/search/Home+Stay/@28.6637625,77.3169925,14z/data=!3m1!4b1!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D",
                            "_blank"
                        );
                    }}
                >
                    Home Stay
                </button>

                <button
                    onClick={() => {
                        window.open(
                            "https://www.google.com/maps/search/Dormitory/@28.6623722,77.3502921,15.26z/data=!4m7!2m6!3m5!2sSantulan+Holistic+Solutions+and+Neurotherapy+Center!3s0x5a0af2e9444593f:0xef13883481b28168!4m2!1d77.358132!2d28.659551?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D",
                            "_blank"
                        );
                    }}
                >
                    Dormitory
                </button>


                <button
                    onClick={() => {
                        window.open("https://www.makemytrip.com/", "_blank");
                    }}
                >
                    Make My Trip
                </button>

                <button
                    onClick={() => {
                        window.open("https://www.goibibo.com/", "_blank");
                    }}
                >
                    Goibibo
                </button>


            </div>

            <div className="button-row">
                <span className="label">Nearby Food Services:</span>
                <button
                    onClick={() => {
                        window.open(
                            "https://www.google.com/maps/search/home+cooked+food+near+santulan+holistic+solutions+vasundhara+ghaziabad/@28.6491769,77.3664843,14.92z?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D",
                            "_blank"
                        );
                    }}
                >
                    Tiffin / Food Services
                </button>

                <button
                    onClick={() => {
                        window.open("https://www.swiggy.com/", "_blank");
                    }}
                >
                    Swiggy
                </button>

                <button
                    onClick={() => {
                        window.open("https://www.zomato.com/ncr", "_blank");
                    }}
                >
                    Zomato
                </button>
            </div>

            <div className="button-row">
                <span className="label">Transport:</span>
                <button
                    onClick={() => {
                        window.open("https://www.uber.com/in/en/", "_blank");
                    }}
                >
                    Uber
                </button>

                <button
                    onClick={() => {
                        window.open("https://www.olacabs.com/", "_blank");
                    }}
                >
                    Ola
                </button>

                <button
                    onClick={() => {
                        window.open(
                            "https://www.google.com/maps/search/Taxi+near+Santulan+Holistic+Solutions+Ghaziabad/",
                            "_blank"
                        );
                    }}
                >
                    Nearby Transport / Commute Assistance
                </button>
            </div>



        </div>
    );
}

export default ResidentialArrangements;
