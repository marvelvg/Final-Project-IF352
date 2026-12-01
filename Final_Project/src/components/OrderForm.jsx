const OrderForm = ({ namaMethod, metode, setMetode, keranjang, setKeranjang, onAdd, onDelete, faktur, setFaktur, formHandle, setFormHandle }) => {

    const totalBelanjaan = keranjang.reduce((acc, item) =>
        acc += item.price * item.qty, 0
    )

    function handleSubmit(e) {
        e.preventDefault();
        setFaktur(() => ({ ...faktur, metoda: metode }));
        setFormHandle(!formHandle);
    }

    function handleContactChange(e) {
        const { name, value } = e.target;

        setFaktur((item) => ({
            ...item,
            [name]: value
        })
        );
    }



    return (
        <div className="col-md-3 me-2">
            <div className="g-5">
                <div className="d-flex flex-column">
                    <h2 className="" style={{
                        color: "white", fontFamily: "'Playfair Display', serif",
                    }}> Keranjang Belanja </h2>
                    {keranjang.map((item) =>
                        <div className="d-flex flex-row justify-content-between">
                            <div className="d-flex flex-row justify-content-between align-items-center" key={item.id}>
                                <p className="mt-3" style={{ color: "white" }}> {item.name} </p>
                                <div className="d-flex flex-row justify-content-between align-items-center ms-1" style={{ position: "relative" }}>
                                    <button className="btn btn-outline-warning btn-sm rounded-circle fw-bold" style={{ width: 32, height: 32 }} onClick={() => onDelete(item)}>-</button>
                                    <span className="text-light text-center" style={{ minWidth: 24 }}>{item.qty}</span>
                                    <button className="btn btn-warning btn-sm rounded-circle fw-bold" style={{ width: 32, height: 32 }} onClick={() => onAdd(item)}>+</button>
                                </div>
                            </div>
                            <p className="mt-3" style={{ color: "white" }}> {item.price * item.qty} </p>
                        </div>
                    )}
                </div>

                <hr style={{ color: "black" }}></hr>

                <div className="d-flex flex-row justify-content-between">
                    <p className="" style={{ color: "white", fontWeight: "bold" }}> Total belanjaan </p>
                    <p className="" style={{ color: "white" }}> Rp. {totalBelanjaan} </p>
                </div>

                <form className="d-flex flex-column mt-5" onSubmit={handleSubmit}>
                    <h2 className="mt-4" style={{
                        color: "white", fontFamily: "'Playfair Display', serif",
                    }}> Form Pemesanan </h2>
                    <label htmlFor="Name" className="text-light"> Nama Pemesan </label>
                    <input className="mt-2 text-light" type="text" id="Name"
                        name="nama"
                        value={faktur.nama}
                        onChange={handleContactChange}
                    />

                    <label htmlFor="nomor" className="text-light"> No HP / WA </label>
                    <input
                        className="mt-2" type="text" id="nomor"
                        value={faktur.wa}
                        name="wa"
                        onChange={handleContactChange}

                    />

                    <p className="text-light mt-3"> Metode </p>
                    <div className="d-flex flex-row g-3">
                        {namaMethod.map((item) =>
                            <button className={`btn ${metode === item ? "btn-warning" : "btn-outline-warning"} ms-2`} type="button" onClick={() => setMetode(item)} key={item}> {item} </button>
                        )}
                    </div>

                    <label htmlFor="Catatan" className="text-light mt-4"> CATATAN (Opsional) </label>
                    <input
                        className="form-control-lg" type="text" id="Catatan"
                        style={{ height: 60, fontSize: 12 }}
                        value={faktur.catatan}
                        name="catatan"
                        onChange={handleContactChange}
                    />
                    <button className="btn btn-warning mt-3">Pesan Sekarang</button>
                </form>
            </div>
        </div>
    );
}

export default OrderForm;