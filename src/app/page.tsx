"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { ResultCharactersT } from "./types/character";
import api from "@/api/api";
import CharacterCard from "./components/CharacterCard";
import Filtros, { statusOptions, genderOptions } from "./components/Filtros";
import Paginador from "./components/Paginador";

const MainPage = () => {
    const [resultCharacters, setResultCharacters] = useState<ResultCharactersT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState(statusOptions[0]);
    const [gender, setGender] = useState(genderOptions[0]);
    const [name, setName] = useState("");
    const [activeName, setActiveName] = useState("");

    const fetchCharacters = () => {
        setLoading(true);
        api.get(`/character?page=${page}${status ? `&status=${status}` : ""}${gender ? `&gender=${gender}` : ""}${activeName ? `&name=${activeName}` : ""}`).then((e) => {
            setResultCharacters(e.data);
        }).catch(() => {
            setResultCharacters(null);
        }).finally(() => {
            setLoading(false);
        });
    };

    useEffect(() => {
        fetchCharacters();
    }, [page, status, gender, activeName]);

    const handleStatusChange = () => {
        const idx = statusOptions.indexOf(status);
        setStatus(statusOptions[(idx + 1) % statusOptions.length]);
        setActiveName(name);
        setPage(1);
    };

    const handleGenderChange = () => {
        const idx = genderOptions.indexOf(gender);
        setGender(genderOptions[(idx + 1) % genderOptions.length]);
        setActiveName(name);
        setPage(1);
    };

    const handleSearch = () => {
        setActiveName(name);
        setPage(1);
    };

    return (
        <div className="ContainerMainPage">
            <Filtros
                status={status}
                gender={gender}
                name={name}
                setName={setName}
                onStatusChange={handleStatusChange}
                onGenderChange={handleGenderChange}
                onSearch={handleSearch}
            />
            {loading && <h1>Cargando...</h1>}
            {!loading && (!resultCharacters || resultCharacters.results.length === 0) && (
                <h1>No se encontraron personajes</h1>
            )}
            {!loading && resultCharacters && resultCharacters.results.length > 0 && (
                <div className="ContainerCharacters">
                    {resultCharacters.results.map((e) => (
                        <CharacterCard key={e.id} personaje={e} />
                    ))}
                </div>
            )}
            {!loading && resultCharacters && (
                <Paginador
                    next={!!resultCharacters.info.next}
                    prev={!!resultCharacters.info.prev}
                    page={page}
                    totalPages={resultCharacters.info.pages}
                    setPage={(p) => setPage(p)}
                />
            )}
        </div>
    );
};

export default MainPage;
