import { formatarReal, type Transacao } from '../tipos';

type Props = {
    transacoes: Transacao[];
    onEditar: (transacao: Transacao) => void;
    onRemover: (id: string) => void;
};

export default function ListaTransacoes({ transacoes, onEditar, onRemover }: Props) {
    return (
        <section className="space-y-3">
            <h2 className="text-xl font-bold">Transações</h2>
            {transacoes.length === 0 && (
                <p className="rounded-xl bg-white p-5 text-slate-500">Nenhuma transação encontrada.</p>
            )}
            <ul className="space-y-2">
                {transacoes.map((t) => (
                    <li key={t.id} className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center">
                        <div className="min-w-0 flex-1 break-words">
                            <p className="font-semibold">{t.descricao}</p>
                            <p className="text-sm text-slate-500">{t.categoria} · {t.tipo}</p>
                        </div>
                        <p className={`font-bold ${t.tipo === 'receita' ? 'text-green-700' : 'text-red-700'}`}>
                            {t.tipo === 'receita' ? '+' : '-'} {formatarReal.format(t.valor)}
                        </p>
                        <div className="flex gap-2">
                            <button onClick={() => onEditar(t)} className="rounded bg-blue-100 px-3 py-1 text-blue-800 hover:bg-blue-200">Editar</button>
                            <button onClick={() => onRemover(t.id)} className="rounded bg-red-100 px-3 py-1 text-red-800 hover:bg-red-200">Remover</button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
