import React, { useState } from 'react';

export default function App() {
  const [estados, setEstados] = useState([]);
  const [buscando, setBuscando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  async function buscarEstados() {
    setBuscando(true);
    setMensagem('Buscando estados…');

    try {
      const resposta = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome');
      if (!resposta.ok) throw new Error('Falha na API do IBGE');

      const estadosRecebidos = await resposta.json();
      setEstados(estadosRecebidos);
      setMensagem('');
    } catch {
      setMensagem('Não foi possível buscar os estados. Tente novamente.');
    } finally {
      setBuscando(false);
    }
  }

  return (
    <>
      <h1>Estados Brasileiros</h1>
      <button type="button" onClick={buscarEstados} disabled={buscando}>Buscar estados</button>
      <p role="status">{mensagem}</p>
      <ul>
        {estados.map(estado => (
          <li key={estado.id}>{estado.nome}</li>
        ))}
      </ul>
    </>
  );
}
