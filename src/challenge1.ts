/**
 * Filtra un array de regalos eliminando aquellos que contengan '#' o sean strings vacíos
 * @param {string[]} gifts - The array of gifts to filter
 * @returns {string[]} An array with the unique filtered gifts
 */
export function filterGifts(gifts: string[]): string[] {
    // Validar entrada nula o vacía
    if (!gifts || gifts.length === 0) {
        return [];
    }

    // Filtrar regalos que contengan '#' y strings vacíos
    return gifts.filter(gift => gift && gift.trim() !== '' && !gift.includes('#'));
}
