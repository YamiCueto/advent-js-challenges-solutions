import { filterGifts } from './challenge1';

describe('filterGifts', () => {
    test('debe filtrar regalos con # del array', () => {
        const gifts = ['car', 'doll#arm', 'ball', '#train'];
        const result = filterGifts(gifts);
        expect(result).toEqual(['car', 'ball']);
    });

    test('debe retornar array vacío cuando la entrada es vacía', () => {
        const gifts: string[] = [];
        const result = filterGifts(gifts);
        expect(result).toEqual([]);
    });

    test('debe eliminar strings vacíos y con solo espacios', () => {
        const gifts = ['car', '', 'ball', '  ', 'bike'];
        const result = filterGifts(gifts);
        expect(result).toEqual(['car', 'ball', 'bike']);
    });

    test('debe retornar array vacío cuando todos los elementos tienen #', () => {
        const gifts = ['#car', 'doll#arm', '#ball'];
        const result = filterGifts(gifts);
        expect(result).toEqual([]);
    });

    test('debe retornar todos los elementos cuando ninguno tiene #', () => {
        const gifts = ['car', 'doll', 'ball', 'train'];
        const result = filterGifts(gifts);
        expect(result).toEqual(['car', 'doll', 'ball', 'train']);
    });

    test('debe manejar mezcla de casos: #, vacíos y válidos', () => {
        const gifts = ['robot', '', '#toy', 'game', '  ', 'puzzle#piece', 'book'];
        const result = filterGifts(gifts);
        expect(result).toEqual(['robot', 'game', 'book']);
    });

    test('debe retornar array vacío cuando la entrada es null', () => {
        const result = filterGifts(null as any);
        expect(result).toEqual([]);
    });

    test('debe retornar array vacío cuando la entrada es undefined', () => {
        const result = filterGifts(undefined as any);
        expect(result).toEqual([]);
    });
});
