const variantes = {
    primary: "text-primary-600 border-primary-600 hover:bg-primary-600 focus:ring-primary-200",
    secondary: "text-secondary-700 border-secondary-600 hover:bg-secondary-600 focus:ring-secondary-200",
    success: "text-success-700 border-success-600 hover:bg-success-600 focus:ring-success-200",
    error: "text-error-700 border-error-600 hover:bg-error-600 focus:ring-error-200",
    warning: "text-warning-800 border-warning-600 hover:bg-warning-500 focus:ring-warning-200",
    info: "text-background-700 border-background-600 hover:bg-background-600 focus:ring-background-200",
};

const tamanios = {
xs: "text-xs px-2 py-1.5",
s: "text-sm px-3 py-2.0",
m: "text-base px-4 py-2.5",
l: "text-lg px-5 py-3.0",
xl: "text-xl px-6 py-3.5",
};

function MiBoton({ children = "Boton JSX", variant = "primary", size = "xs", onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`w-fit cursor-pointer border bg-white font-medium leading-5 rounded-card text-sm px-4 py-2.5 ${variantes[variant]} ${tamanios[size]}`}
        >
            {children}
        </button>
    );
}

export default MiBoton