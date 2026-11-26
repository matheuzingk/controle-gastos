import { formatarReal } from '../tipos';

type Props = {
    receitas: number;
    despesas: number;
    saldo: number;
};

export default function Resumo({ receitas, despesas, saldo }: Props) {
    return (
        <section aria-label="Resumo financeiro" className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-4 shadow-sm">
                <h2>Receitas</h2>
                <p className="text-xl font-bold text-green-700">{formatarReal.format(receitas)}</p>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-sm">
                <h2>Despesas</h2>
                <p className="text-xl font-bold text-red-700">{formatarReal.format(despesas)}</p>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-sm">
                <h2>Saldo</h2>
                <p className={`text-xl font-bold ${saldo < 0 ? 'text-red-700' : 'text-blue-700'}`}>
                    {formatarReal.format(saldo)}
                </p>
            </div>
        </section>
    );
}
