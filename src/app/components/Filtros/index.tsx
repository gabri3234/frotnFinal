"use client";
import "./styles.css";

const statusOptions = ["", "Alive", "Dead", "unknown"];
const genderOptions = ["", "Female", "Male", "Genderless", "unknown"];

const Filtros = ({
    status,
    gender,
    name,
    setName,
    onStatusChange,
    onGenderChange,
    onSearch
}: {
    status: string,
    gender: string,
    name: string,
    setName: (name: string) => void,
    onStatusChange: () => void,
    onGenderChange: () => void,
    onSearch: () => void
}) => {

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            onSearch();
        }
    };

    return (
        <div className="ContainerFiltros">
            <div className="FiltroBtn" onClick={onStatusChange}>
                <p>Estado: {status || "Todos"}</p>
            </div>
            <div className="FiltroBtn" onClick={onGenderChange}>
                <p>Género: {gender || "Todos"}</p>
            </div>
            <div className="FiltroNomber">
                <input
                    className="InputNombre"
                    type="text"
                    placeholder="busca aqui por nombre rey "
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <div className="BuscarBtn" onClick={onSearch}>
                    <p>Buscar aqui </p>
                </div>
            </div>
        </div>
    );
};

export { statusOptions, genderOptions };
export default Filtros;
