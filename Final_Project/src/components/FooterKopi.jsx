import "../App.css";
import whatsappIcon from "../assets/whatsapp-icon.webp";
import facebookIcon from "../assets/facebook-icon.webp";
import instagramIcon from "../assets/Instagram-icon.png";
import youtubeIcon from "../assets/logo-youtube.png";

const FooterKopi = () => {
    return (
        <footer className="bg-footer py-5">
            <div className="container">
                <div className="row">

                    <div className="col-md-2 mb-4">
                        <h2 className="text-white">Perusahaan</h2>
                        <a href="#" className="text-white d-block mb-3 text-decoration-none">Tentang</a>
                        <a href="#" className="text-white d-block mb-3 text-decoration-none">Produk</a>
                        <a href="#" className="text-white d-block text-decoration-none">Blog</a>
                    </div>

                    <div className="col-md-2 mb-4">
                        <h2 className="text-white">Gabung</h2>
                        <a href="#" className="text-white d-block mb-3 text-decoration-none">Mitra</a>
                        <a href="#" className="text-white d-block text-decoration-none">Usaha</a>
                    </div>

                    <div className="col-md-2 mb-4">
                        <h2 className="text-white">Karir</h2>
                        <a href="#" className="text-white d-block mb-3 text-decoration-none">Pelajar</a>
                        <a href="#" className="text-white d-block text-decoration-none">Professional</a>
                    </div>

                    <div className="col-md-2 mb-4">
                        <h2 className="text-white">Hubungi kami</h2>
                        <a href="#" className="text-white d-block mb-3 text-decoration-none">Bantuan</a>
                        <a href="#" className="text-white d-block text-decoration-none">Lokasi Kami</a>
                    </div>

                    <div className="col-md-4 mb-4">
                        <h2 className="text-white">Connect With Us</h2>

                        <div className="d-flex gap-3 mt-4">
                            <a className="content-footer" href="https://wa.me/6289534401889">
                                <img src={whatsappIcon} width="25" height="25" alt="WhatsApp" />
                            </a>
                            <a className="content-footer" href="#">
                                <img src={facebookIcon} width="25" height="25" alt="Facebook" />
                            </a>
                            <a className="content-footer" href="#">
                                <img src={instagramIcon} width="25" height="25" alt="Instagram" />
                            </a>
                            <a className="content-footer" href="#">
                                <img src={youtubeIcon} width="30" height="30" alt="YouTube" />
                            </a>
                        </div>
                    </div>

                </div>

                <hr className="border-light opacity-50" />

                <div className="mt-4">
                    <p className="text-white mb-0">
                        © 1979 Kedai Kopi Nusantara | Kedai Kopi Nusantara adalah merek milik PT Kedai Kopi Nusantara Tbk.
                        Terdaftar pada Direktorat Jendral Kekayaan Intelektual
                        Republik Indonesia.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default FooterKopi;