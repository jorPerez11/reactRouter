import React from 'react';

const CardPerfil = ({ nombre, edad, profesion, ciudad, imagen }) => (
  <div className="card shadow-sm text-center p-3" style={{ width: '18rem' }}>
    <img src={imagen} className="card-img-top rounded" alt={nombre} />
    <div className="card-body">
      <h5 className="card-title text-primary">{nombre}</h5>
      <p className="mb-1"><strong>Edad:</strong> {edad} años</p>
      <p className="mb-1"><strong>Profesión:</strong> {profesion}</p>
      <p className="mb-3"><strong>Ciudad:</strong> {ciudad}</p>
      <button className="btn btn-outline-primary w-100">Contactar</button>
    </div>
  </div>
);

const InfoCard = () => (
  <div className="d-flex justify-content-center gap-4">
    <CardPerfil 
      nombre="Juan Pérez" 
      edad={28} 
      profesion="Desarrollador Web" 
      ciudad="San Salvador" 
      imagen="https://www.desktophut.com/images/thumb_1675100753_303502.jpg" 
    />
    <CardPerfil 
      nombre="María López" 
      edad={25} 
      profesion="Diseñadora UX/UI" 
      ciudad="Santa Tecla" 
      imagen="https://static0.gamerantimages.com/wordpress/wp-content/uploads/2025/04/hollow-knight-silksong-hornet-key-art.jpeg" 
    />
  </div>
);
export default InfoCard;