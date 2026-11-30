const OrderForm = ({ namaMethod, metode, setMetode, keranjang, setKeranjang }) => {

    const totalBelanjaan = keranjang.reduce((acc, item) =>
        acc += item.price, 0
    )
    return (
        <div className="col-md-3 me-2">
            <div className="g-5">
                <div className="d-flex flex-column">
                    <h2 className="" style={{ color: "darkgoldenrod" }}> Keranjang Belanja </h2>
                    {keranjang.map((item) =>
                        <div className="d-flex flex-row justify-content-between">

                            <div className="d-flex flex-row justify-content-between align-items-center">
                                <p className="mt-3" style={{ color: "darkgoldenrod" }}> {item.name} </p>
                                <div className="d-flex flex-row align-items-center ms-3" style={{ position: "relative" }}>
                                    <button className="btn btn-warning"> + </button>
                                    <p className="text-dark" style={{ position: "absolute", top: 10, left: 40 }}> 0 </p>
                                    <button className="btn btn-warning ms-3"> - </button>
                                </div>
                            </div>
                            <p className="" style={{ color: "darkgoldenrod" }}> {item.price} </p>
                        </div>
                    )}


                </div>

                <hr style={{ color: "black" }}></hr>

                <div className="d-flex flex-row justify-content-between">
                    <p className="" style={{ color: "darkgoldenrod", fontWeight: "bold" }}> Total belanjaan </p>
                    <p className="" style={{ color: "darkgoldenrod" }}> Rp. {totalBelanjaan} </p>
                </div>

                <form className="d-flex flex-column mt-5" onSubmit={{}}>
                    <h2 className="mt-4" style={{ color: "darkgoldenrod" }}> Form Pemesanan </h2>
                    <label htmlFor="Name" className="text-dark"> Nama Pemesan </label>
                    <input className="mt-2" type="text" id="Name" />

                    <label htmlFor="nomor" className="text-dark"> No HP / WA </label>
                    <input className="mt-2" type="text" id="nomor" />

                    <p className="text-dark mt-3"> Metode </p>
                    <div className="d-flex flex-row g-3">
                        {namaMethod.map((item) =>
                            <button className={`btn ${metode === item ? "btn-warning" : "btn-outline-warning"} ms-2`} type="button" onClick={() => setMetode(item)}> {item} </button>
                        )}
                    </div>

                    <label htmlFor="Catatan" className="text-dark mt-4"> CATATAN (Opsional) </label>
                    <input className="form-control-lg" type="text" id="Catatan" style={{ height: 60 }} />
                    <button className="btn btn-warning mt-3">Pesan Sekarang</button>
                </form>
            </div>
        </div>
    );
}

export default OrderForm;