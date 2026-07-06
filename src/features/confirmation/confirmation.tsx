import { useState } from "react";
import { Button } from "primereact/button";

export default function ConfirmarAsistencia() {
    const [nombre, setNombre] = useState("");
    const [tocado, setTocado] = useState(false);

    const telefonoNovio = "5493517139157"; // 👈 cambiar
    const telefonoNovia = "5493518910535"; // 👈 cambiar

    const soloLetrasYEspacios = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]+$/;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        // Normaliza y filtra todo lo que no sea letra (incluye tildes) o espacio
        const cleaned = raw
            .normalize("NFC")
            .replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]+/g, "");
        setNombre(cleaned);
    };

    const nombreValido = nombre.trim().length > 0 && soloLetrasYEspacios.test(nombre);

    const generarLink = (telefono: string) => {
        const mensaje = encodeURIComponent(
            `Hola! Soy ${nombre} y confirmo mi asistencia a la boda 💍`
        );

        return `https://wa.me/${telefono}?text=${mensaje}`;
    };

    return (
        <div
            style={{
                textAlign: "center",
                marginTop: "40px",
                marginBottom: "40px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                alignItems: "center",
                width: "100%",
                padding: "0 16px",
                boxSizing: "border-box"
            }}
        >


            <h2 className="text-white">Confirmar asistencia</h2>
            <h3 className="text-white mb-2">El valor de la entrada es de $107.000</h3>
            <h2 className="text-white">Alias: andres.moises.nx</h2>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <input
                    id="nombre"
                    type="text"
                    placeholder="Tu nombre"
                    value={nombre}
                    onChange={handleChange}
                    onBlur={() => setTocado(true)}
                    required
                    aria-required="true"
                    aria-invalid={tocado && !nombreValido}
                    aria-describedby="nombre-ayuda"
                    style={{
                        padding: "12px",
                        borderRadius: "8px",
                        border: `1px solid ${tocado && !nombreValido ? "#ef4444" : "rgba(255,255,255,0.5)"}`,
                        width: "250px",
                        background: "rgba(255,255,255,0.15)",
                        color: "white",
                    }}
                />
                {tocado && !nombreValido && (
                    <small id="nombre-ayuda" style={{ color: "#ef4444", fontSize: "12px" }}>
                        Este campo es obligatorio (solo letras y espacios)
                    </small>
                )}
            </div>

            <p className="text-sm max-w-xs sm:max-w-sm text-center text-white" style={{ marginTop: "8px" }}>
                Podés confirmar con:
            </p>

            <div className="flex sm:flex-row flex-col items-center text-center gap-3 mt-1">
                <a
                    href={nombreValido ? generarLink(telefonoNovio) : "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={!nombreValido ? "opacity-50 pointer-events-none" : ""}
                >
                    <Button className="bg-[#A47148]! text-center border-none hover:bg-[#8C5E3C]! w-56">
                        El novio
                    </Button>
                </a>

                <a
                    href={nombreValido ? generarLink(telefonoNovia) : "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={!nombreValido ? "opacity-50 pointer-events-none" : ""}
                >
                    <Button className="bg-[#A47148]! border-none hover:bg-[#8C5E3C]! w-56">
                        La novia
                    </Button>
                </a>
            </div>

            <p className="text-xs max-w-xs sm:max-w-sm text-center text-white" style={{ marginTop: "10px" }}>
                Debido a la capacidad limitada del salón, cada invitación es personal e
                intransferible.
            </p>
        </div>
    );
}
