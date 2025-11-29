import isapple from "../helper/isapple";
import { expect } from "vitest";

describe('isapple', () => {
    it('debe retornar boolean', () => {
        const result = isapple('naranja');
        expect(typeof result).toBe('boolean');
    });

    it('debe retornar true', () => {
        const result = isapple('manzana');
        expect(result).toBe(true);
    });

    it('debe retornar false', () => {
        const result = isapple('arandano');
        expect(result).toBe(false);
    });
});
