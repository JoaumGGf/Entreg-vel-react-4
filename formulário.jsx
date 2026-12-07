import { useState } from "react";

function Formulario({ adicionarTarefa }) {

    const [titulo, setTitulo] = useState("");
    const [erro, setErro] = useState("");

    function handleSubmit(event) {

        event.preventDefault();

        if (!titulo.trim()) {
            setErro("Digite o nome da tarefa.");
            return;
        }

        adicionarTarefa(titulo.trim());

        setTitulo("");
        setErro("");
    }

    return (
        <section className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-4">
                Nova tarefa
            </h2>

            <form onSubmit={handleSubmit}>

                <label
                    htmlFor="tarefa"
                    className="block font-medium mb-2"
                >
                    Nome da tarefa
                </label>

                <input
                    id="tarefa"
                    type="text"
                    placeholder="Ex: Estudar React"
                    value={titulo}
                    onChange={event => {
                        setTitulo(event.target.value);
                        setErro("");
                    }}
                    className={`w-full border-2 rounded-lg p-3
                        outline-none
                        ${erro
                            ? "border-red-500 bg-red-50"
                            : "border-gray-300 focus:border-indigo-500"
                        }`}
                />

                {erro && (
                    <p className="text-red-600 text-sm mt-2">
                        {erro}
                    </p>
                )}

                <button
                    type="submit"
                    className="mt-4 bg-indigo-600 hover:bg-indigo-700
                               text-white px-5 py-3 rounded-lg font-medium"
                >
                    Adicionar tarefa
                </button>

            </form>

        </section>
    );
}

export default Formulario;