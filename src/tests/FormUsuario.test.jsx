import { render, screen } from "@testing-library/react";
import FormUsuario from "../components/FormUsuario";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect } from "vitest";

describe('FormUsuario componente', () => {
    let button;
    let textField;
    let heading2;

    beforeEach(() => {
        render(<FormUsuario />);
        button = screen.getByRole('button', { name: 'Submit' });
        textField = screen.getByLabelText('Nombre');
        heading2 = screen.getByRole('heading');
    });

    it('el botón se encuentra en el documento', () => {
        expect(button).toBeInTheDocument();
    });

    it('el textfield se encuentra en el documento', () => {
        expect(textField).toBeInTheDocument();
    });

    it('el heading se encuentra en el documento', () => {
        expect(heading2).toBeInTheDocument();
    });

    it('el textfield se borra cuando se pulsa en el botón submit', async () => {
        const user = userEvent.setup();
        await user.clear(textField);
        await user.type(textField, 'Texto de prueba');
        await user.click(button);

        expect(textField).toHaveValue('');
    });
});