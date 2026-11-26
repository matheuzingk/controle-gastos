import { categorias, type Categoria, type Tipo } from '../tipos';

type Props = {
    categoria: Categoria | 'todas';
    tipo: Tipo | 'todos';
    onCategoria: (categoria: Categoria | 'todas') => void;
    onTipo: (tipo: Tipo | 'todos') => void;
};

export default function Filtros({ categoria, tipo, onCategoria, onTipo }: Props) {
    return (
        <div className="grid gap-3 rounded-xl bg-white p-4 sm:grid-cols-2">
            <label>
                Categoria
                <select value={categoria} onChange={(e) => onCategoria(e.target.value as Categoria | 'todas')} className="mt-1 block w-full rounded border border-slate-300 p-2">
                    <option value="todas">Todas</option>
                    {categorias.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </label>
            <label>
                Tipo
                <select value={tipo} onChange={(e) => onTipo(e.target.value as Tipo | 'todos')} className="mt-1 block w-full rounded border border-slate-300 p-2">
                    <option value="todos">Todos</option>
                    <option value="receita">Receitas</option>
                    <option value="despesa">Despesas</option>
                </select>
            </label>
        </div>
    );
}
