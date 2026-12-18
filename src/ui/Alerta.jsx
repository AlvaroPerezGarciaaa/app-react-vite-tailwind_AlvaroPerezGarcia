const variantes = {
    success: "border-success-200 bg-success-50 text-success-700",
    error: "border-error-200 bg-error-50 text-error-700",
    warning: "border-warning-200 bg-warning-50 text-warning-800",
    info: "border-background-300 bg-background-50 text-background-700",
};

const iconos = {
    success: "\u2713",
    error: "\u00d7",
    warning: "!",
    info: "i",
};

const titulos = {
    success: "Exito",
    error: "Error",
    warning: "Advertencia",
    info: "Informacion",
};

function Alerta({ children = "Alerta JSX", variant = "info" }) {
    return (
    <div className={`flex items-center gap-3 rounded-card border p-4 shadow-xs ${variantes[variant]}`} role="alert">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-bold">
            {iconos[variant]}
        </span>
        <div className="flex-1 text-sm text-body-700">
            <strong className="block text-body-900">{titulos[variant]}</strong>
            <span>{children}</span>
        </div>
    </div>
);
}

export default Alerta;
