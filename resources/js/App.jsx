import "../css/app.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import ToastProvider from "./Components/Toast/ToastProvider";

createInertiaApp({
    title: (title) => `${title} | Cashbook`,
    resolve: (name) => {
        const pages = import.meta.glob("./Pages/**/*.jsx", { eager: true });
        return pages[`./Pages/${name}.jsx`];
    },
    setup({ el, App, props }) {
        createRoot(el).render(
            <ToastProvider>
                <App {...props} />
            </ToastProvider>
        );
    },
});
