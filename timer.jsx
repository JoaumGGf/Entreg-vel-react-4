import { useState, useEffect } from "react";

function Timer() {

    const [segundos, setSegundos] = useState(0);

    useEffect(() => {

        const inicio = Date.now();

        const intervalo = setInterval(() => {

            setSegundos(
                Math.floor((Date.now() - inicio) / 1000)
            );

        }, 1000);

        return () => {
            clearInterval(intervalo);
        };

    }, []);

    const horas = Math.floor(segundos / 3600);

    const minutos = Math.floor((segundos % 3600) / 60);

    const segundosRestantes = segundos % 60;

    const tempo = [
        horas,
        minutos,
        segundosRestantes
    ].map(valor =>
        String(valor).padStart(2, "0")
    ).join(":");

    return (
        <section className="bg-indigo-600 text-white
                            p-6 rounded-xl shadow">

            <p className="text-indigo-200">
                Tempo de utilização
            </p>

            <h2 className="text-4xl font-bold font-mono mt-2">
                {tempo}
            </h2>

            <p className="text-sm text-indigo-200 mt-2">
                Tempo desde que a página foi aberta.
            </p>

        </section>
    );
}

export default Timer;