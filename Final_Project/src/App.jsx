import { useState, useEffect } from "react";
import HeaderKopi from "./components/HeaderKopi";
import Menu from "./components/Menu";
import OrderForm from "./components/OrderForm";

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
  let Counter = 0;
  const buttonName = ["Semua", "Coffee-Based", "Non-Coffee", "Snacks"];

  // Category
  const [selected, setSelected] = useState("");
  const tipeKopiFilter = (selected === "Semua" || selected === "") ? items : items.filter((item) => item.category === selected);
  // items.filter((item) => item.category == selected || selected == "" || selected == "Semua") //Cara 2

  const namaMethod = ["Dine In", "Take away", "Delivery"];
  const [metode, setMetode] = useState("");

  const [keranjang, setKeranjang] = useState([]);

  const addHandler = (item) => {
    setKeranjang([...keranjang, item]);
  }

  return (
    <div className=" text-light max-height w-auto" style={{ height: '4800px', backgroundColor: "lightyellow" }}>
      <HeaderKopi Counter={Counter} />
      <div className="row">
        {/* Main Menu */}
        <Menu buttonName={buttonName} key={buttonName} tipeKopiFilter={tipeKopiFilter} selected={selected} setSelected={setSelected} onAdd={addHandler} />
        {/* Keranjang  Belanja & Form Pemesanan*/}
        <OrderForm items={items} namaMethod={namaMethod} metode={metode} setMetode={setMetode} keranjang={keranjang} setKeranjang={setKeranjang} />

      </div>
    </div >
  );
}


