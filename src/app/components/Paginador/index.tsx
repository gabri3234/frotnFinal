import "./styles.css";

const Paginador = ({ next, prev, page, totalPages, setPage }: {
    next: boolean,
    prev: boolean,
    page: number,
    totalPages: number,
    setPage: (page: number) => void
}) => {

    const getPaginas = () => {
        const primeras = [1, 2, 3];
        const ultimas = [totalPages - 2, totalPages - 1, totalPages];
        const todas = new Set([...primeras, page, ...ultimas]);
        return Array.from(todas).filter(p => p >= 1 && p <= totalPages).sort((a, b) => a - b);
    };

    const paginas = getPaginas();

    return (
        <div className="PaginadorContainer">
            {prev && (
                <div className="arrowContainer" onClick={() => setPage(page - 1)}>
                    <p>{"<"}</p>
                </div>
            )}
            {paginas.map((p) => (
                <div
                    key={p}
                    className={p === page ? "arrowContainer PaginaActual" : "arrowContainer"}
                    onClick={() => setPage(p)}
                >
                    <p>{p}</p>
                </div>
            ))}
            {next && (
                <div className="arrowContainer" onClick={() => setPage(page + 1)}>
                    <p>{">"}</p>
                </div>
            )}
        </div>
    );
};

export default Paginador;
