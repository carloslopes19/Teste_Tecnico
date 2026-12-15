import { useParams } from "react-router"

export default function UserDetail() {
    
const { id } = useParams()

    return (
        <h1>Detalhes do Usuário {id}</h1>
    )
}