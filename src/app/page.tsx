'use client'

import { useQuery } from "@apollo/client/react";

import { GET_CHARACTERS } from "@/features/characters/queries";
import "./page.css"
import { ResultsQuery, ResultsQueryVariables } from "@/gql/graphql"
import "./globals.css" 
import { useState } from "react";
import Paginacion from "./components/Paginacion";
import { useRouter } from "next/navigation";

const Home = () => {
    const [pagina, setPagina] = useState(1)
    const router=useRouter()
    const { data, loading, error } = useQuery<ResultsQuery, ResultsQueryVariables>(GET_CHARACTERS, {
        variables: { page: pagina }
    })


    if (loading) return <p>Loading...</p>
    if (error) return <p>Error</p>

    return (
        <div className="container">
            {data?.characters?.results?.map((c) => (
                <div key={c?.id} onClick={()=>router.push(`/character/${c?.id}`)} className="listCharacters">
                    <img className="imagen" src={c?.image ?? ""} alt={c?.name ?? ""}></img>
                    <p className="name">{c?.name}</p>
                    <p className="status">{c?.status}</p>

                </div>
            ))}

            <Paginacion        
                page={pagina}
                setPage={setPagina}
                info={data?.characters?.info}
            />
        </div>
    )
}


export default Home;