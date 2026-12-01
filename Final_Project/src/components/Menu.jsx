import "../App.css";

const Menu = ({ buttonName, tipeKopiFilter, selected, setSelected, onAdd, headerHandle }) => {

    return (
        <div className={`${headerHandle ? "col-md-8" : "col-md-12"}`}>
            <h2 className="ms-2" style={{
                color: "white", fontFamily: "'Playfair Display', serif",
            }}> Menu </h2>

            {/* Category */}
            <div>
                {buttonName.map((item) =>
                    < button className={`btn ${selected == item ? "btn-warning" : "btn-outline-warning"} m-2 rounded`} key={item}
                        onClick={() => {
                            setSelected(item);
                        }}> {item} </button>
                )}
            </div>

            {/* Container  */}
            <div className="row text-dark g-4 ms-2">
                {tipeKopiFilter.map((item) =>

                    <div className={`${headerHandle ? "ms-2" : "ms-4"} col-lg-3 mb-2 rounded justify-content-center biar-keren`} style={{ position: "relative", backgroundColor: "darkgoldenrod", maxWidth: 320 }} >
                        <div className="card align-items-center mt-3 relative">
                            <img className={`card-img ${!item.available && "opacity-50"}`} src={item.image} alt={item.image} style={{ width: 150, height: 100 }} />
                            <button hidden={item.available} className="btn btn-outline-warning text-dark absolute" style={{ position: "absolute", bottom: 30 }} disabled> {!item.available && "Habis"}</button>
                        </div>

                        <div className="card-body" style={{}}>
                            <h4
                                className="card-title text-light" style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}> {item.name} </h4>
                            <p
                                className="card-text text-light"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            > {item.price} </p>
                            <p className="card-text text-light small" style={{ fontWeight: 300 }}> {item.description} </p>
                            <p className="card-text text-light"> {item.category} </p>


                            <div className="mt-auto mb-3">
                                <p className="text-light fw-bold fs-5 mb-2">Rp. {item.price}</p>
                                <button
                                    className={`btn w-100 rounded-pill fw-semibold ${item.available ? "btn-warning" : "btn-secondary"}`}
                                    disabled={!item.available}
                                    onClick={() => onAdd(item)}
                                >
                                    {item.available ? "Tambah" : "Tidak ada"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>

        </div >
    );
}

export default Menu;