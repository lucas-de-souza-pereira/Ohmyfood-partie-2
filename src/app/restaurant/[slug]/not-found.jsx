
import Link from "next/link"

export default async function NotFound({params}){

    return(
        <div style={{marginTop:"200px", display:"flex", flexDirection:"column" , alignItems:"center", gap:"20px"}}>
        <h2>Erreur 404 Not Found :</h2>
        <p>Le restaurant recherché n'a pas pu être trouvé</p>
        <Link href="/" style={{fontSize:"18px", fontWeight:"600"}}>Retourner au menu principal</Link>
        </div>

    )

}


