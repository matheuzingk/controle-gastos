import { useState } from 'react';
import FormTransacao from './components/FormTransacao';
import Filtros from './components/Filtros';
import Resumo from './components/Resumo';
import ListaTransacoes from './components/ListaTransacoes';
import type { Categoria, Tipo, Transacao } from './tipos';

export default function App() {
    const [transacoes, setTransacoes] = useState<Transacao[]>([]);
    const [editando, setEditando] = useState<Transacao | undefined>(undefined);
    const [categoria, setCategoria] = useState<Categoria | 'todas'>('todas');
    const [tipo, setTipo] = useState<Tipo | 'todos'>('todos');

    function salvar(transacao: Transacao) {
        if (editando) {
            setTransacoes((lista) => lista.map((t) => t.id === transacao.id ? transacao : t));
            setEditando(undefined);
        } else {
            setTransacoes((lista) => [...lista, transacao]);
        }
    }

    function remover(id: string) {
        setTransacoes((lista) => lista.filter((t) => t.id !== id));
        if (editando?.id === id) {
            setEditando(undefined);
        }
    }

    const receitas = transacoes.filter((t) => t.tipo === 'receita').reduce((total, t) => total + t.valor, 0);
    const despesas = transacoes.filter((t) => t.tipo === 'despesa').reduce((total, t) => total + t.valor, 0);
    const saldo = receitas - despesas;

    const filtradas = transacoes.filter((t) => {
        return (categoria === 'todas' || t.categoria === categoria) &&
            (tipo === 'todos' || t.tipo === tipo);
    });

    return (
        <main className="mx-auto max-w-6xl p-4 md:p-8">
            <header className="mb-6">
                <h1 className="text-3xl font-bold text-blue-900">Controle de Gastos Pessoais</h1>
                <p className="mt-2 text-slate-600">Organize suas receitas e despesas do mês.</p>
            </header>
            <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
                <FormTransacao
                    key={editando?.id ?? 'nova'}
                    transacao={editando}
                    onSalvar={salvar}
                    onCancelar={() => setEditando(undefined)}
                />
                <div className="min-w-0 space-y-4">
                    <Resumo receitas={receitas} despesas={despesas} saldo={saldo} />
                    <Filtros categoria={categoria} tipo={tipo} onCategoria={setCategoria} onTipo={setTipo} />
                    <ListaTransacoes transacoes={filtradas} onEditar={setEditando} onRemover={remover} />
                </div>
            </div>
        </main>
    );
}
