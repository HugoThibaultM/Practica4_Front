
'use client'
import { useParams, useRouter } from "next/navigation"
import { useQuery } from "@apollo/client/react"

import { GET_CHARACTER } from "@/features/characters/queries"
import{CharacterQuery,CharacterQueryVariables} from "@/gql/graphql"

const CharacterPage=()=>{
    const {id}=useParams()
    const router=useRouter()
    const {data,loading,error}=useQuery<CharacterQuery, CharacterQueryVariables>(GET_CHARACTER,{
        variables:{characterId: String(id) }
    })

    return(
        <div className="containerCharacter">

            <h1>Character {id}</h1>

            {loading && <p>Loading...</p>}
            {error && <p>Error</p>}
            {data && (
                <div>
                    <p className="nombreCharacter">Name: {data.character?.name}</p>
                    <p className="species">Species: {data.character?.species}</p>
                    <p className="statusName">Status: {data.character?.status}</p>
                    <p className="origin">Origin: {data.character?.origin?.name}</p>
                </div>
            )}
            


            <button onClick={()=>router.push("/")}>Volver</button>


        </div>
    )
}

export default CharacterPage