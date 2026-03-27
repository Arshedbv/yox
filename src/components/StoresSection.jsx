import "./../styles/stores-section.css";

import store1 from "../assets/store-1.jpg";
import store2 from "../assets/store-2.jpg";
import store3 from "../assets/store-3.jpg";
import store4 from "../assets/store-4.jpg";

const stores = [
    {
        id: 1,
        name: "Yox Fashion Store",
        location: "Iritty",
        image: store1,
    },
    {
        id: 2,
        name: "Yox Gents Shoppe",
        location: "Irikkur",
        image: store2,
    },
    {
        id: 3,
        name: "Yox Mens Store",
        location: "Kuthuparamba",
        image: store3,
    },
    {
        id: 4,
        name: "Yox Mens Store",
        location: "Kannur",
        image: store4,
    },
];

function StoreCard({ store }) {
    return (
        <article className="stores-card">
            <img src={store.image} alt={store.name} className="stores-card__image" />

            <div className="stores-card__overlay" />

            <div className="stores-card__content">
                <h3>{store.name}</h3>
                <p>{store.location}</p>
            </div>
        </article>
    );
}

export default function StoresSection() {
    return (
        <section className="stores-section">
            <div className="stores-section__container">
                <div className="stores-section__header">
                    <span className="stores-section__line" />
                    <p>Visit us at these premium locations</p>
                </div>

                <div className="stores-section__grid">
                    {stores.map((store) => (
                        <StoreCard key={store.id} store={store} />
                    ))}
                </div>

                <div className="stores-section__footer">
                    <button className="stores-section__button">View All Locations</button>
                </div>
            </div>
        </section>
    );
}