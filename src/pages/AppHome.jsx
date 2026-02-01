import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Renda from '../components/Renda';
import Dashboard from '../components/Dashboard';
import TransacaoForm from '../components/TransacaoForm';
import TransacaoList from '../components/TransacaoList';

export default function AppHome({ user, onLogout }) {
  const STORAGE_KEY = `financasAppDados_${user}`;
  
  const [rendaTotal, setRendaTotal] = useState(() => {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? JSON.parse(dados).rendaTotal || 0 : 0;
  });
  
  const [gastoTotal, setGastoTotal] = useState(() => {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? JSON.parse(dados).gastoTotal || 0 : 0;
  });
  
  const [gastosPorCategoria, setGastosPorCategoria] = useState(() => {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? (JSON.parse(dados).gastosPorCategoria || { essencial: 0, opcional: 0, investimento: 0 }) : { essencial: 0, opcional: 0, investimento: 0 };
  });
  
  const [transacoes, setTransacoes] = useState(() => {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? (JSON.parse(dados).transacoes || []) : [];
  });
  
  const [editingId, setEditingId] = useState(null);

  // Salvar dados quando mudarem
  useEffect(() => {
    const dados = { rendaTotal, gastoTotal, gastosPorCategoria, transacoes };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
  }, [STORAGE_KEY, rendaTotal, gastoTotal, gastosPorCategoria, transacoes]);

  const handleDefinirRenda = (renda) => {
    setRendaTotal(renda);
    if (transacoes.length > 0 && confirm('Você definiu uma nova renda. Deseja limpar as transações do mês anterior?')) {
      handleResetarMes();
    }
  };

  const handleAdicionarTransacao = (transacao) => {
    const novaTransacao = {
      id: Date.now(),
      timestamp: Date.now(),
      ...transacao
    };
    
    setTransacoes([novaTransacao, ...transacoes]);
    setGastoTotal(prev => prev + transacao.valor);
    setGastosPorCategoria(prev => ({
      ...prev,
      [transacao.categoria]: prev[transacao.categoria] + transacao.valor
    }));
  };

  const handleEditarTransacao = (id, novaTransacao) => {
    const transacaoAntiga = transacoes.find(t => t.id === id);
    if (!transacaoAntiga) return;

    const novoGastoTotal = gastoTotal - transacaoAntiga.valor + novaTransacao.valor;
    setGastoTotal(novoGastoTotal);

    const novoGastosPorCategoria = { ...gastosPorCategoria };
    novoGastosPorCategoria[transacaoAntiga.categoria] -= transacaoAntiga.valor;
    novoGastosPorCategoria[novaTransacao.categoria] += novaTransacao.valor;
    setGastosPorCategoria(novoGastosPorCategoria);

    setTransacoes(transacoes.map(t => 
      t.id === id ? { ...t, ...novaTransacao } : t
    ));
    setEditingId(null);
  };

  const handleExcluirTransacao = (id) => {
    const transacao = transacoes.find(t => t.id === id);
    if (!transacao) return;

    setGastoTotal(prev => prev - transacao.valor);
    setGastosPorCategoria(prev => ({
      ...prev,
      [transacao.categoria]: prev[transacao.categoria] - transacao.valor
    }));
    setTransacoes(transacoes.filter(t => t.id !== id));
  };

  const handleResetarMes = () => {
    if (!confirm('Você tem certeza que deseja resetar o mês? Todas as suas despesas serão apagadas.')) return;
    
    setGastoTotal(0);
    setGastosPorCategoria({ essencial: 0, opcional: 0, investimento: 0 });
    setTransacoes([]);
    setEditingId(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('financasAppCurrentUser');
    onLogout();
  };

  return (
    <>
      <Header user={user} onLogout={handleLogout} />
      <main className="container">
        <Renda rendaTotal={rendaTotal} onDefinirRenda={handleDefinirRenda} onResetar={handleResetarMes} />
        <Dashboard 
          rendaTotal={rendaTotal}
          gastoTotal={gastoTotal}
          gastosPorCategoria={gastosPorCategoria}
        />
        <TransacaoForm 
          key={editingId}
          onAdicionarTransacao={handleAdicionarTransacao}
          rendaTotal={rendaTotal}
          editingId={editingId}
          transacoes={transacoes}
          onEditarTransacao={handleEditarTransacao}
          onCancelarEdicao={() => setEditingId(null)}
        />
        <TransacaoList 
          transacoes={transacoes}
          onEditar={(id) => setEditingId(id)}
          onExcluir={handleExcluirTransacao}
        />
      </main>
    </>
  );
}
