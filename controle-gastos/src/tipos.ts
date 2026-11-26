export type Tipo = 'receita' | 'despesa';
export type Categoria = 'Alimentação' | 'Transporte' | 'Faculdade' | 'Lazer' | 'Salário' | 'Outros';

export type Transacao = {
    id: string;
    descricao: string;
    valor: number;
    categoria: Categoria;
    tipo: Tipo;
};

export const categorias: Categoria[] = [
    'Alimentação', 'Transporte', 'Faculdade', 'Lazer', 'Salário', 'Outros'
];

export const formatarReal = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
});
