
type PaginaProps = {
    page: number;
    setPage: (page: number) => void;
    info?: {
        next?: number | null;
        prev?: number | null;
    } | null;
}


const Paginacion = ({ page, setPage, info }: PaginaProps) => {
    return (
        <div>
            <button
                onClick={() => setPage(page - 1)}
                disabled={info?.prev === null}
            >
                Anterior
            </button>

            <span>{page}</span>

            <button
                onClick={() => setPage(page + 1)}
                disabled={info?.next === null}
            >
                Siguiente
            </button>
        </div>
    )
}

export default Paginacion