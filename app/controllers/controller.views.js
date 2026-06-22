import fetch from "node-fetch";

const API_URL = "http://localhost:3000/api";

// ============================================
// VISTA 1: LOGIN
// ============================================

export const getLogin = (req, res) => {
    if (req.session.token) {
        return res.redirect("/menu");
    }
    res.render("login", { error: null });
};

export const postLogin = async (req, res) => {
    const { usuario, contraseña } = req.body;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ usuario, contraseña })
        });

        const data = await response.json();

        if (!response.ok) {
            return res.render("login", { error: data.error || "Credenciales inválidas" });
        }

        // Login exitoso: guardar token en sesión
        req.session.token = data.token;
        res.redirect("/menu");

    } catch (error) {
        console.error("Error en login:", error);
        res.render("login", { error: "Error de conexión con el servidor. ¿El backend está corriendo en el puerto 3000?" });
    }
};

// ============================================
// VISTA 2: MENÚ PRINCIPAL
// ============================================

export const getMenu = (req, res) => {
    res.render("menu");
};

export const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) console.error("Error al cerrar sesión:", err);
        res.redirect("/");
    });
};

// ============================================
// VISTA 3: LISTAR PRÉSTAMOS
// ============================================

export const getPrestamos = async (req, res) => {
    try {
        const response = await fetch(`${API_URL}/prestamos`, {
            headers: {
                "Authorization": `Bearer ${req.session.token}`
            }
        });

        if (!response.ok) {
            throw new Error("Error al obtener préstamos");
        }

        const prestamos = await response.json();
        res.render("listar", { prestamos, error: null });

    } catch (error) {
        console.error("Error:", error);
        res.render("listar", { prestamos: [], error: "No se pudo cargar la lista de préstamos." });
    }
};

// ============================================
// VISTA 4: CREAR PRÉSTAMO
// ============================================

export const getNuevoPrestamo = (req, res) => {
    res.render("crear", { error: null });
};

export const postCrearPrestamo = async (req, res) => {
    const { cliente, monto, tasa_interes, plazo_meses, estado } = req.body;

    try {
        const response = await fetch(`${API_URL}/prestamos`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${req.session.token}`
            },
            body: JSON.stringify({
                cliente,
                monto: parseFloat(monto),
                tasa_interes: parseFloat(tasa_interes),
                plazo_meses: parseInt(plazo_meses, 10),
                estado
            })
        });

        if (!response.ok) {
            const data = await response.json();
            return res.render("crear", { error: data.error || "Error al crear préstamo" });
        }

        res.redirect("/prestamos");

    } catch (error) {
        console.error("Error:", error);
        res.render("crear", { error: "Error de conexión con el servidor" });
    }
};

// ============================================
// VISTA 5: EDITAR PRÉSTAMO
// ============================================

export const getEditarPrestamo = async (req, res) => {
    const { id } = req.params;

    try {
        const response = await fetch(`${API_URL}/prestamos/${id}`, {
            headers: {
                "Authorization": `Bearer ${req.session.token}`
            }
        });

        if (!response.ok) {
            return res.redirect("/prestamos");
        }

        const prestamo = await response.json();
        res.render("editar", { prestamo, error: null });

    } catch (error) {
        console.error("Error:", error);
        res.redirect("/prestamos");
    }
};

export const postEditarPrestamo = async (req, res) => {
    const { id, cliente, monto, tasa_interes, plazo_meses, estado } = req.body;

    try {
        const response = await fetch(`${API_URL}/prestamos/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${req.session.token}`
            },
            body: JSON.stringify({
                cliente,
                monto: parseFloat(monto),
                tasa_interes: parseFloat(tasa_interes),
                plazo_meses: parseInt(plazo_meses, 10),
                estado
            })
        });

        if (!response.ok) {
            const data = await response.json();
            const prestamo = { id, cliente, monto, tasa_interes, plazo_meses, estado };
            return res.render("editar", { prestamo, error: data.error || "Error al actualizar" });
        }

        res.redirect("/prestamos");

    } catch (error) {
        console.error("Error:", error);
        const prestamo = { id, cliente, monto, tasa_interes, plazo_meses, estado };
        res.render("editar", { prestamo, error: "Error de conexión" });
    }
};

// ============================================
// VISTA 6: ELIMINAR PRÉSTAMO
// ============================================

export const postEliminarPrestamo = async (req, res) => {
    const { id } = req.body;

    try {
        const response = await fetch(`${API_URL}/prestamos/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${req.session.token}`
            }
        });

        if (!response.ok) {
            console.error("Error al eliminar préstamo");
        }

        res.redirect("/prestamos");

    } catch (error) {
        console.error("Error:", error);
        res.redirect("/prestamos");
    }
};
