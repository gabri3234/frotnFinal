import Link from "next/link";
import { CharacterT } from "@/app/types/character";
import "./styles.css";

const CharacterCard = ({ personaje }: { personaje: CharacterT }) => {
    return (
        <Link href={`/character/${personaje.id}`} className="ContainerCharcterCard">
            <img src={personaje.image} alt={personaje.name} />
            <div className="InfoConatiner">
                <h1>{personaje.name}</h1>
                <p>Estado: {personaje.status}</p>
                <p>Género: {personaje.gender}</p>
            </div>
        </Link>
    );
};

export default CharacterCard;
