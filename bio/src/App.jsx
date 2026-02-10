import React, { useState } from 'react';
import './App.css'; // Não esqueça de importar o CSS aqui

const App = () => {
  // 1. O estado inicial tenta pegar do navegador. 
  // Se não tiver nada salvo, ele usa a foto que está na sua pasta public (/perfil.jpg)
  const [profileImg, setProfileImg] = useState(
    localStorage.getItem('savedProfileImg') || "/perfil.jpg"
  );

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      
      reader.onloadend = () => {
        const base64String = reader.result;
        setProfileImg(base64String);
        // Salva a nova foto no navegador para não sumir no refresh
        localStorage.setItem('savedProfileImg', base64String);
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container">
      <h1 className="welcome">WELCOME</h1>

      {/* Clique na moldura para trocar a foto */}
      <label htmlFor="upload-photo">
        <div className="image-frame">
          <img src={profileImg} alt="Profile" />
        </div>
      </label>
      
      <input 
        type="file" 
        id="upload-photo" 
        className="hidden-input" 
        onChange={handleImageChange} 
        accept="image/*"
      />

      <div className="name-section">
        <h2 className="name-text">RYAN</h2>
    
        <h2 className="name-text"> &nbsp; &nbsp; &nbsp; JUNIO</h2>
      </div>

      <div className="grid-links">
        <a href="https://br.pinterest.com/ryanjuniofc/_profile/" className="btn-link">Pinterest</a>
        <a href="http://github.com/ryanjuni" className="btn-link">Github</a>
        <a href="https://codepen.io/Ryan-Junio" className="btn-link">Codepen</a>
        <a href="https://portifolio-woad-two-nw5mse1ulj.vercel.app/" className="btn-link">Portifolio</a>
      </div>

      <div className="footer-handle">@RYANJUNIOO</div>
    </div>
  );
};

export default App;