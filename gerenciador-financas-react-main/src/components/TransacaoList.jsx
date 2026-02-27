import { useState } from 'react';

const EditIcon = () => (
  <svg fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4L18.5 2.5z"></path>
  </svg>
);

const DeleteIcon = () => (
  <svg fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

function formatarData(timestamp) {
  if (!timestamp) return '';
  const data = new Date(timestamp);
  const options = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  };
  return data.toLocaleString('pt-BR', options).replace(',', ' -');
}

export default function TransacaoList({ transacoes, onEditar, onExcluir }) {
  const [buscaTermo, setBuscaTermo] = useState('');
  const [filtroDia, setFiltroDia] = useState('');
  const [filtroMes, setFiltroMes] = useState('');
  const [filtroAno, setFiltroAno] = useState('');

  const transacoesFiltradas = transacoes.filter((t) => {
    const descricao = t.descricao.toLowerCase();
    const termoBusca = buscaTermo.toLowerCase();

    let matchDesc = !termoBusca || descricao.includes(termoBusca);
    let matchDia = true;
    let matchMes = true;
    let matchAno = true;

    if (filtroDia || filtroMes || filtroAno) {
      const data = new Date(t.timestamp);
      const dia = data.getDate();
      const mes = data.getMonth() + 1;
      const ano = data.getFullYear();

      if (filtroDia) matchDia = dia == filtroDia;
      if (filtroMes) matchMes = mes == filtroMes;
      if (filtroAno) matchAno = ano == filtroAno;
    }

    return matchDesc && matchDia && matchMes && matchAno;
  });

  return (
    <>
      <h2>Histórico de Despesas</h2>
      <input
        type="search"
        id="input-busca"
        placeholder="Buscar despesa por descrição..."
        value={buscaTermo}
        onChange={(e) => setBuscaTermo(e.target.value)}
      />

      <div className="filtros-container">
        <input
          type="number"
          id="filtro-dia"
          placeholder="Dia (ex: 5)"
          min="1"
          max="31"
          value={filtroDia}
          onChange={(e) => setFiltroDia(e.target.value)}
        />
        <input
          type="number"
          id="filtro-mes"
          placeholder="Mês (ex: 11)"
          min="1"
          max="12"
          value={filtroMes}
          onChange={(e) => setFiltroMes(e.target.value)}
        />
        <input
          type="number"
          id="filtro-ano"
          placeholder="Ano (ex: 2025)"
          min="2020"
          max="2100"
          value={filtroAno}
          onChange={(e) => setFiltroAno(e.target.value)}
        />
      </div>

      <ul id="lista-transacoes">
        {transacoesFiltradas.length === 0 ? (
          <li style={{ textAlign: 'center', color: 'var(--cor-texto-secundario)' }}>
            Nenhuma transação registrada
          </li>
        ) : (
          transacoesFiltradas.map((t) => (
            <li key={t.id} className={t.categoria} data-timestamp={t.timestamp}>
              <div className="transacao-info">
                <span className="transacao-descricao">{t.descricao}</span>
                <span className="transacao-valor">- R$ {t.valor.toFixed(2)}</span>
                <span className="transacao-data">{formatarData(t.timestamp || t.id)}</span>
              </div>
              <div className="transacao-acoes">
                <button
                  className="btn-edit"
                  data-id={t.id}
                  title="Editar"
                  onClick={() => onEditar(t.id)}
                >
                  <EditIcon />
                </button>
                <button
                  className="btn-delete"
                  data-id={t.id}
                  title="Excluir"
                  onClick={() => onExcluir(t.id)}
                >
                  <DeleteIcon />
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </>
  );
}
