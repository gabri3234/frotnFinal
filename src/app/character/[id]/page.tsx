"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CharacterT } from "@/app/types/character";
import api from "@/api/api";

const CharacterPage = () => {
    const params = useParams();
    const id = params.id;

    const [character, setCharacter] = useState<CharacterT | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/character/${id}`).then((e) => {
            setCharacter(e.data);
        }).finally(() => {
            setLoading(false);
        });
    }, [id]);

    if (loading) {
        return <h1>Cargando...</h1>;
    }

    if (!character) {
        return <h1>Personaje no encontrado</h1>;
    }

    return (
        <div className="ContainerCharacterDetalle">
            <Link href="/" className="VolverBtn">
                <p>{"< volver para atras"}</p>
            </Link>
            <div className="ContainerDetalleInfo">
                <img src={character.image} alt={character.name} className="ImagenDetalle" />
                <div className="InfoDetalleConatiner">
                    <h1>{character.name}</h1>
                    <p>Género: {character.gender}</p>
                    <p>Estado: {character.status}</p>
                    <p>Especie: {character.species}</p>
                 <p>ID: {character.id}</p> 
                   <p>Origen: {character.origin.name}</p>
                    <p>Ubicación: {character.location.name}</p>
                </div>
            </div>
        </div>
    );
};

export default CharacterPage;
