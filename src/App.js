import React, { Component } from 'react';
import './App.css';
import logoBarberia from './logo2.jpg';
import corteJPEG from './corte.JPEG';

// 1. IMPORTACIONES DE PRIMEREACT Y AXIOS
import 'primeicons/primeicons.css';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { CitaService } from './services/CitaService';

// --- COMPONENTE: NAVEGACIÓN ---
const Navbar = () => (
  <header className="header">
    <div className="logo-container">
      <img src={logoBarberia} alt="Logo" className="logo-img" />
    </div>
    <nav className="menu">
      <a href="#"><i className="pi pi-calendar"></i> Gestión de citas</a>
      <a href="#"><i className="pi pi-users"></i> Clientes</a>
      <a href="#"><i className="pi pi-briefcase"></i> Servicios</a>
      <a href="https://www.facebook.com/share/175reEEvo8/" target="_blank" rel="noreferrer">
        <i className="pi pi-facebook"></i>
      </a>
    </nav>
  </header>
);

// --- COMPONENTE PRINCIPAL ---
export default class App extends Component {
  constructor() {
    super();
    this.state = {
      // Estado para la tabla
      citas: [],
      // Estado para el formulario de reserva (lo que se borró)
      nuevoNombre: '',
      nuevoTelefono: '',
      nuevoServicio: 'Corte'
    };
    this.citaService = new CitaService();
  }

  componentDidMount() {
    this.citaService.getAll().then(data => this.setState({ citas: data }));
  }

  // Función para manejar el formulario de reservas
  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Reserva exitosa para ${this.state.nuevoNombre}!`);
    // Aquí podrías agregar lógica para enviar a MySQL con Axios
  };

  render() {
    return (
      <main className="main">
        <Navbar />

        <section className="contenedor section-2">
          <article className="s2-textos">
            <h1 className="titulo">BIENVENIDOS A WASON STUDIO</h1>
            <hr />
            <p>Donde el arte del corte cobra vida.</p>
          </article>

          <article className="s2-servicio-ofrecido">
            <div className="servicio-img-container">
              <img src={corteJPEG} alt="Corte Wason" className="servicio-img" />
            </div>
            <div className="servicio-texto-container">
              <h2>SERVICIOS QUE OFRECEMOS</h2>
              <p>Elevamos el cuidado personal a una forma de arte.</p>
              <div className="links-servicios">
                <a href="#">RIZOS</a> | <a href="#">COLOR</a> | <a href="#">CORTES</a>
              </div>
            </div>
          </article>

          {/* --- REINSTALANDO EL FORMULARIO DE RESERVAS --- */}
          <article className="s2-servicio-agendamiento">
            <div className="servicio-texto-container">
              <h2>AGENDAR MI CITA</h2>
              <form onSubmit={this.handleSubmit} className="booking-form">
                <input 
                  name="nuevoNombre" 
                  placeholder="Tu Nombre" 
                  onChange={this.handleChange} 
                  required 
                />
                <input 
                  name="nuevoTelefono" 
                  placeholder="Tu Teléfono" 
                  onChange={this.handleChange} 
                  required 
                />
                <select name="nuevoServicio" onChange={this.handleChange}>
                  <option value="Corte">Corte de Cabello</option>
                  <option value="Barba">Arreglo de Barba</option>
                  <option value="Facial">Limpieza Facial</option>
                </select>
                <button type="submit" className="btn-agendar">RESERVAR AHORA</button>
              </form>
            </div>
          </article>

          {/* --- TABLA DE GESTIÓN (REQUISITO SENA) --- */}
          <article style={{ marginTop: '40px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h2 style={{ color: '#333', textAlign: 'center' }}>LISTADO DE CITAS (ADMIN)</h2>
            <DataTable value={this.state.citas} responsiveLayout="scroll">
              <Column field="id" header="ID"></Column>
              <Column field="cliente" header="Cliente"></Column>
              <Column field="servicio" header="Servicio"></Column>
              <Column field="telefono" header="Teléfono"></Column>
            </DataTable>
          </article>

        </section>

        <footer className="contenedor section-3">
          <div className="footer-legal">
            <p>&copy; 2026 Javier Guerrero  |  Ivor Durango Ruiz</p>
            <p> La Unión, Nariño</p>
            <p> Colombia</p>
          </div>
        </footer>
      </main>
    );
  }
}