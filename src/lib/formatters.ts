/** ================== STRING FORMATTERS ================== */

/** Capitaliza a primeira letra de uma string */
export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

/** Verifica se a string está vazia */
export const isStringEmpty = (str: string) => !str || !str.trim().length;

/** Remove todos os caracteres especiais, acentos e espaços, e retorna apenas letras e números */
export const cleanString = (str: string): string =>
  str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '');

/** ================== NUMBER FORMATTERS ================== */

/** Formata número como moeda BRL: 1000 -> R$ 1.000,00 */
export const formatCurrency = (value: number, locale = 'pt-BR', currency = 'BRL') =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(value);

/** Limita casas decimais */
export const fixedDecimals = (value: number, decimals = 2) => value.toFixed(decimals);

/** Converte porcentagem de decimal para string: 0.123 -> "12.3%" */
export const decimalToStringPercent = (value: number, decimals: number = 1) =>
  `${(value * 100).toFixed(decimals)}%`;

/** Gera um número aleatório entre min e max */
export const generateRandomNumber = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

/** ================== DATE FORMATTERS ================== */

/** Formata data: "dd/mm/yyyy" */
export const formatDateBR = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('pt-BR');
};

/** Formata data e hora: "dd/mm/yyyy hh:mm" */
export const formatDateTimeBR = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('pt-BR', {
    hour12: false,
  });
};

/** Formata hora: "hh:mm:ss" */
export const formatTimeBR = (date: Date | string) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('pt-BR', {
    hour12: false,
  });
};

/** ================== OTHER FORMATTERS ================== */

/** Formata telefone para (xx) xxxx-xxxx (Fixo) ou (xx) xxxxx-xxxx (Celular) */
export const formatPhoneBR = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }
  return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
};

/** Formata CPF (xxx.xxx.xxx-xx) ou CNPJ (xx.xxx.xxx/xxxx-xx) */
export const formatCpfCnpj = (value: string): string => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length <= 11) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4').substring(0, 14);
  }
  return cleaned.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5').substring(0, 18);
};

/** Formata CEP: xxxxx-xxx */
export const formatCep = (cep: string): string => {
  const cleaned = cep.replace(/\D/g, '');
  return cleaned.replace(/(\d{5})(\d{3})/, '$1-$2');
};

/** Gera um slug a partir de uma string */
export const toSlug = (str: string): string =>
  str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
