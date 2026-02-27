import { useState } from 'react';

const getInitialFormState = (editingId, transacoes) => {
  if (editingId && transacoes) {
    const transacao = transacoes.find(t => t.id === editingId);
    if (transacao) {
      return {
        descricao: transacao.descricao,
        valor: transacao.valor.toString(),
        categoria: transacao.categoria,
        isEditMode: true
      };
    }
  }
  return { descricao: '', valor: '', categoria: '', isEditMode: false };
};

export default function TransacaoForm({
  onAdicionarTransacao,
  rendaTotal,
  editingId,
  transacoes,
  onEditarTransacao,
  onCancelarEdicao
}) {
  const [form, setForm] = useState(getInitialFormState(editingId, transacoes));
  const isEditMode = form.isEditMode;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.descricao.trim() === '' || isNaN(parseFloat(form.valor)) || parseFloat(form.valor) <= 0 || form.categoria === '') {
      alert('Por favor, preencha todos os campos corretamente.');
      return;
    }

    if (rendaTotal <= 0) {
      alert('Por favor, defina sua renda mensal primeiro.');
      return;
    }

    const novaTransacao = { descricao: form.descricao, valor: parseFloat(form.valor), categoria: form.categoria };

    if (isEditMode && editingId) {
      onEditarTransacao(editingId, novaTransacao);
    } else {
      onAdicionarTransacao(novaTransacao);
    }

    handleLimpar();
  };

  const handleLimpar = () => {
    setForm({ descricao: '', valor: '', categoria: '', isEditMode: false });
    onCancelarEdicao();
  };

  return (
    <form id="form-transacao" className={isEditMode ? 'edit-mode' : ''} onSubmit={handleSubmit}>
      <h3>Adicionar Despesa</h3>

      <label htmlFor="descricao">Descrição da Despesa</label>
      <input
        type="text"
        id="descricao"
        placeholder="Ex: Aluguel, Cinema, Ações"
        value={form.descricao}
        onChange={(e) => setForm({ ...form, descricao: e.target.value })}
        required
      />

      <label htmlFor="valor">Valor da Despesa</label>
      <input
        type="number"
        id="valor"
        placeholder="Ex: 50.00"
        value={form.valor}
        onChange={(e) => setForm({ ...form, valor: e.target.value })}
        min="0"
        step="0.01"
        required
      />

      <label htmlFor="categoria">Categoria</label>
      <select
        id="categoria"
        value={form.categoria}
        onChange={(e) => setForm({ ...form, categoria: e.target.value })}
        className={form.categoria}
        required
      >
        <option value="">Selecione a categoria</option>
        <option value="essencial">Essencial (Moradia, Contas, Mercado)</option>
        <option value="opcional">Opcional (Lazer, Compras, Restaurante)</option>
        <option value="investimento">Investimento/Poupança (Ações, Fundo, Dívidas)</option>
      </select>

      <div className="form-botoes">
        <button type="submit" id="btn-submit">
          {isEditMode ? 'Salvar Edição' : 'Adicionar Despesa'}
        </button>
        {isEditMode && (
          <button type="button" id="btn-cancel-edit" onClick={handleLimpar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
