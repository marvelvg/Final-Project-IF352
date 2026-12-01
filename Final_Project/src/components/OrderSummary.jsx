const OrderSummary = ({ faktur, keranjang }) => {
    const totalBelanjaan = keranjang.reduce((acc, item) =>
        acc + item.price * item.qty, 0
    );

    return (
        <div className="col-md-3">
            <div className="card shadow-sm rounded-4 overflow-hidden biar-keren">
                <div className="card-header text-center py-3" style={{ backgroundColor: "darkgoldenrod" }}>
                    <h4 className="mb-0 fw-bold text-dark" style={{ fontFamily: "'Playfair Display', serif" }}>Order Summary</h4>
                </div>

                <div className="card-body">
                    <h6 className="fw-bold" style={{ color: "darkgoldenrod" }}>Data Pemesan</h6>
                    <div className="d-flex justify-content-between small">
                        <p className="text-secondary mb-1">Nama</p>
                        <p className="text-dark mb-1">{faktur.nama}</p>
                    </div>
                    <div className="d-flex justify-content-between small">
                        <p className="text-secondary mb-1">No HP / WA</p>
                        <p className="text-dark mb-1">{faktur.wa}</p>
                    </div>
                    <div className="d-flex justify-content-between small">
                        <p className="text-secondary mb-1">Metode</p>
                        <p className="text-dark mb-1">{faktur.metoda}</p>
                    </div>
                    <div className="d-flex justify-content-between small">
                        <p className="text-secondary mb-1">Catatan</p>
                        <p className="text-dark text-end text-break mb-1 ms-3">{faktur.catatan}</p>
                    </div>

                    <hr className="border-warning" />

                    <h6 className="fw-bold" style={{ color: "darkgoldenrod" }}>Pesanan</h6>
                    {keranjang.map((item) =>
                        <div className="d-flex justify-content-between align-items-center mb-2" key={item.id}>
                            <div>
                                <p className="text-dark fw-semibold mb-0">{item.name}</p>
                                <p className="text-secondary small mb-0">{item.qty} x Rp. {item.price}</p>
                            </div>
                            <p className="text-dark mb-0">Rp. {item.price * item.qty}</p>
                        </div>
                    )}

                    <hr className="border-warning" />

                    <div className="d-flex justify-content-between align-items-center">
                        <p className="text-dark fw-bold mb-0">Total</p>
                        <p className="fw-bold fs-5 mb-0" style={{ color: "darkgoldenrod" }}>Rp. {totalBelanjaan}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OrderSummary;