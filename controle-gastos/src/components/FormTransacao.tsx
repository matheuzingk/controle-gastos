import { useState, type FormEvent } from 'react';
import { categorias, type Categoria, type Tipo, type Transacao } from '../tipos';

type Props = {
    transacao?: Transacao;
    onSalvar: (transacao: Transacao) => void;
    onCancelar: () => void;
};

export default function FormTransacao({ transacao, onSalvar, onCancelar }: Props) {
    const [descricao, setDescricao] = useState(transacao?.descricao ?? '');
    const [valor, setValor] = useState(transacao?.valor.toString() ?? '');
    const [categoria, setCategoria] = useState<Categoria>(transacao?.categoria ?? 'Alimentação');
    const [tipo, setTipo] = useState<Tipo>(transacao?.tipo ?? 'despesa');
    const [tentouEnviar, setTentouEnviar] = useState(false);

    const descricaoInvalida = (descricao.match(/\p{L}/gu) ?? []).length < 3;
    const valorNumerico = Number(valor);
    const valorInvalido = !Number.isFinite(valorNumerico) || valorNumerico <= 0;

    function salvar(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setTentouEnviar(true);

        if (descricaoInvalida || valorInvalido) {
            return;
        }

        onSalvar({
            id: transacao?.id ?? crypto.randomUUID(),
            descricao: descricao.trim(),
            valor: valorNumerico,
            categoria,
            tipo,
        });

        setDescricao('');
        setValor('');
        setTentouEnviar(false);
    }

    return (
        <form onSubmit={salvar} noValidate className="space-y-4 rounded-xl bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold">
                {transacao ? 'Editar transação' : 'Nova transação'}
            </h2>
            <label className="block">
                Descrição
                <input
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    className="mt-1 w-full rounded border border-slate-300 p-2 focus:outline-2 focus:outline-blue-500"
                    placeholder="Ex.: Lanche na faculdade"
                />
                {tentouEnviar && descricaoInvalida && (
                    <span className="block text-sm text-red-600">Informe pelo menos 3 letras.</span>
                )}
            </label>
            <label className="block">
                Valor (R$)
                <input
                    type="number"
                    step="0.01"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    className="mt-1 w-full rounded border border-slate-300 p-2 focus:outline-2 focus:outline-blue-500"
                />
                {tentouEnviar && valorInvalido && (
                    <span className="block text-sm text-red-600">Informe um valor maior que zero.</span>
                )}
            </label>
            <label className="block">
                Categoria
                <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value as Categoria)}
                    className="mt-1 w-full rounded border border-slate-300 p-2"
                >
                    {categorias.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </label>
            <fieldset className="flex gap-4">
                <legend className="mb-2">Tipo</legend>
                <label className="flex items-center gap-2">
                    <input type="radio" name="tipo" checked={tipo === 'receita'} onChange={() => setTipo('receita')} />
                    Receita
                </label>
                <label className="flex items-center gap-2">
                    <input type="radio" name="tipo" checked={tipo === 'despesa'} onChange={() => setTipo('despesa')} />
                    Despesa
                </label>
            </fieldset>
            <button type="submit" className="w-full rounded bg-blue-700 p-2 font-semibold text-white hover:bg-blue-800 focus:outline-2 focus:outline-blue-500">
                {transacao ? 'Salvar alterações' : 'Adicionar'}
            </button>
            {transacao && (
                <button type="button" onClick={onCancelar} className="w-full rounded bg-slate-200 p-2 hover:bg-slate-300">
                    Cancelar
                </button>
            )}
        </form>
    );
}
