const Menu = ({ buttonName, tipeKopiFilter, selected, setSelected, onAdd }) => {

    return (
        <div className="col-md-8">
            <h2 className="ms-2" style={{ color: "darkgoldenrod" }}> Menu </h2>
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

                    <div className="col-lg-3 ms-2 mb-2 rounded justify-content-center" style={{ position: "relative", backgroundColor: "darkgoldenrod", maxWidth: 320 }}>
                        <div className="card align-items-center mt-3 relative">
                            <img className={`card-img ${!item.available && "opacity-50"}`} src={item.image} alt={item.image} style={{ width: 150, height: 100 }} />
                            <button hidden={item.available} className="btn btn-outline-warning text-dark absolute" style={{ position: "absolute", bottom: 30 }} disabled> {!item.available && "Habis"}</button>
                        </div>

                        <div className="card-body" style={{}}>
                            <h4 className="card-title text-light"> {item.name} </h4>
                            <p className="card-text text-light"> {item.price} </p>
                            <p className="card-text text-light"> {item.description} </p>
                            <p className="card-text text-light"> {item.category} </p>

                            <div className="d-flex flex-row justify-content-center mb-3 " style={{ bottom: 3 }}>
                                <button className={`btn ${item.available ? "btn-warning" : "btn-outline warning"}`} disabled={!item.available} onClick={() => onAdd(item)} > {item.available ? "Tambah" : "Tidak ada"} </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>

        </div >
    );
}

export default Menu;