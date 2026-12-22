import { CORE_PRODUCTS } from '@/src/data/productsCore';
import { EXTENDED_PRODUCTS } from '@/src/data/productsExtended';
import { Product } from '@/src/types/store';

export const INITIAL_PRODUCTS_DATA: Product[] = [...CORE_PRODUCTS, ...EXTENDED_PRODUCTS];
