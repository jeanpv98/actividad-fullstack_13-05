import { useState } from "react";

const Sidebar = () => {
    const [contador, setcontador] = useState(0)

    function aumentarContador() {
        setcontador((numeroActual) => numeroActual + 1)
    }

    function reinicioContador() {
        setcontador(0)
    }

    function disminuircontador() {
        setcontador((numeroActual) => numeroActual > 0 ? numeroActual - 1 :0)
    }



    return (
        <aside>
            <h2>Sidebar</h2>
            <p>Este sidebar registr la cantidad de clicks</p>

            <div>
                <p>Cantidad de clicks</p>
                <p>{contador}</p>
            </div>
            <button onClick={aumentarContador}
                className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-black transition">
                aumentar
            </button>

            <button onClick={disminuircontador}
                className="w-full bg-green-400 text-white py-2 rounded-lg hover:bg-green-700 transition">
                disminuir
            </button>

            <button onClick={reinicioContador}
                className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-red-700 transition">
                reiniciar
            </button>


        </aside>

    );

};

export default Sidebar;