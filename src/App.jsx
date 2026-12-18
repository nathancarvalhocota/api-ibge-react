import React, { useEffect, useState } from 'react';

export default function App() {
  const [estados, setEstados] = useState([]);

  useEffect(() => {
    fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome')
      .then(resposta => resposta.json())
      .then(estados => setEstados(estados));
  }, []);

  return (
    <ul>
      {estados.map(estado => (
        <li key={estado.id}>{estado.nome}</li>
      ))}
    </ul>
  );
}
