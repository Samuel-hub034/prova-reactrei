import "/src/CSS/header.css";
function header() {
  return (
    <header className="header-style">
      <div className="header-logo-container">
        <img
          className="logo-image"
          src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRPmAbiqxPUgkbINx__ullAB0Tub9dE177BiZkVNAhUxpzm4F55"
          alt=""
        />

        <span className="bold-header">Loja Popular</span>
      </div>
      <nav className="nav-menu">
        <a href="#inicio" className="nav-link">
          {" "}
          Inicio
        </a>
        <a href="#Vantagens" className="nav-link">
          {" "}
          Vantagens
        </a>
        <a href="#Cardápio" className="nav-link">
          {" "}
          Cardápio
        </a>
        <a href="#Sobre Nós" className="nav-link">
          {" "}
          Sobre Nós
        </a>

        <a href="#Localização" className="nav-link">
          {" "}
          Localização
        </a>
        <a href="#Prato do dia" className="nav-link">
          {" "}
          Prato do dia
        </a>
        <a href="#Contato" className="nav-link">
          {" "}
          Contato
        </a>
      </nav>
    </header>
  );
}

export default header;
