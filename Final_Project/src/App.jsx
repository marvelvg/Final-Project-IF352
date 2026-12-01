import { useState, useEffect } from "react";
import HeaderKopi from "./components/HeaderKopi";
import Menu from "./components/Menu";
import OrderForm from "./components/OrderForm";
import OrderSummary from "./components/OrderSummary";
import FooterKopi from "./components/FooterKopi";

export default function App() {
  const [items, setItems] = useState([]);
  const [dataIsLoaded, setDataIsLoaded] = useState(false);

  useEffect(() => {
    fetch("./menu.json")
      .then((res) => res.json())
      .then((json) => {
        setItems(json);
        setDataIsLoaded(true);
      });
  }, []);

  // Isi keranjang
  const buttonName = ["Semua", "Coffee-Based", "Non-Coffee", "Snacks"];

  // Category
  const [selected, setSelected] = useState("");
  const tipeKopiFilter = (selected === "Semua" || selected === "") ? items : items.filter((item) => item.category === selected);
  // items.filter((item) => item.category == selected || selected == "" || selected == "Semua") //Cara 2

  const namaMethod = ["Dine In", "Take away", "Delivery"];
  const [metode, setMetode] = useState("");

  const [keranjang, setKeranjang] = useState([]);

  const addHandler = (item) => {
    if (keranjang.some((inventory) => inventory.id === item.id)) {
      setKeranjang(keranjang.map((inventory) => inventory.id == item.id ? { ...inventory, qty: inventory.qty + 1 } : inventory))
    }

    else {
      setKeranjang([...keranjang, { ...item, qty: 1 }]);
    }
  }

  const deleteHandler = (item) => {
    setKeranjang(keranjang.map((inventory) => inventory.id == item.id ?
      { ...inventory, qty: inventory.qty - 1 } : inventory).filter(inventory => inventory.qty > 0));
  }

  const [faktur, setFaktur] = useState({
    // Data Customer
    nama: "",
    wa: "",
    metoda: "",
    catatan: ""
  });

  const [formHandle, setFormHandle] = useState(false);
  const [headerHandle, setHeaderHandle] = useState(false);

  return (
    <div className=" text-light max-height w-auto" style={{ minHeight: "100vh" }}>

      <HeaderKopi Counter={keranjang} headerHandle={headerHandle} setHeaderHandle={setHeaderHandle} />
      <video
        autoPlay
        muted
        loop
        playsInline
        tabIndex={-1}
        onContextMenu={(e) => e.preventDefault()}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          zIndex: -1,
          filter: "brightness(0.5)" // digelapkan supaya teks terbaca
        }}
      >
        <source src="./asset/pekerja.webm" type="video/webm" />
        Browser Anda tidak mendukung pemutaran video.
      </video>

      <div className="row">
        {/* Main Menu */}
        <Menu headerHandle={headerHandle} buttonName={buttonName} key={buttonName} tipeKopiFilter={tipeKopiFilter} selected={selected} setSelected={setSelected} onAdd={addHandler} />
        {/* Keranjang  Belanja & Form Pemesanan*/}
        {headerHandle ?

          (!formHandle ?
            <OrderForm items={items} formHandle={formHandle} setFormHandle={setFormHandle} namaMethod={namaMethod} metode={metode} setMetode={setMetode} keranjang={keranjang} setKeranjang={setKeranjang} onAdd={addHandler} onDelete={deleteHandler} faktur={faktur} setFaktur={setFaktur} />
            :
            <OrderSummary faktur={faktur} keranjang={keranjang} />)

          : ""
        }

      </div>

      <FooterKopi />
    </div >
  );
}


