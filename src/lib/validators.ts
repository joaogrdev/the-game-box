import { z } from 'zod';
import { cleanString } from './formatters';

/** Validador de email */
export const emailValidator = z
  .string()
  .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Email inválido');

/** Validador de URL */
export const urlValidator = z
  .string()
  .regex(/^(https?:\/\/)?[\w-]+(\.[\w-]+)+([\w.,@?^=%&:/~+#-]*[\w@?^=%&/~+#-])?$/, 'URL inválida');

/** Validador de Nome (apenas letras e espaços) */
export const nameValidator = z
  .string()
  .trim()
  .min(1, 'Nome não pode estar vazio')
  .regex(/^[A-Za-zÀ-ÿ\s]+$/, 'Nome deve conter apenas letras e espaços');

/** Validador de Senha (mínimo 8 caracteres, ao menos 1 número e 1 letra) */
export const passwordValidator = z
  .string()
  .min(8, 'Senha deve ter ao menos 8 caracteres')
  .regex(/[A-Za-z]/, 'Senha deve conter ao menos uma letra')
  .regex(/[0-9]/, 'Senha deve conter ao menos um número');

/** Validador de CPF (apenas números) */
export const cpfValidator = z
  .string()
  .transform(v => cleanString(v))
  .refine(v => v.length === 11, 'CPF deve ter 11 dígitos');

/** Validador de CNPJ (apenas números) */
export const cnpjValidator = z
  .string()
  .transform(v => cleanString(v))
  .refine(v => v.length === 14, 'CNPJ deve ter 14 dígitos');

/** Validador de Telefone (com DDD opcional) */
export const phoneValidator = z
  .string()
  .transform(v => cleanString(v))
  .refine(v => v.length >= 10 && v.length <= 11, 'Telefone inválido');

/** Validador de CEP */
export const cepValidator = z
  .string()
  .transform(v => cleanString(v))
  .refine(v => v.length === 8, 'CEP inválido');
