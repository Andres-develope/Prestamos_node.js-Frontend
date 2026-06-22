import { Router } from "express";
import {
    getLogin, postLogin,
    getMenu, logout,
    getPrestamos,
    getNuevoPrestamo, postCrearPrestamo,
    getEditarPrestamo, postEditarPrestamo,
    postEliminarPrestamo
} from "../controllers/controller.views.js";
import { verificarSesion } from "../middleware/auth.middleware.js";

const router = Router();

// ============================================
// RUTAS DE AUTENTICACIÓN (sin protección)
// ============================================
router.get("/", getLogin);
router.post("/login", postLogin);

// ============================================
// RUTAS PROTEGIDAS (requieren sesión activa)
// ============================================
router.get("/menu", verificarSesion, getMenu);
router.get("/logout", logout);

// CRUD de Préstamos
router.get("/prestamos", verificarSesion, getPrestamos);
router.get("/prestamos/nuevo", verificarSesion, getNuevoPrestamo);
router.post("/prestamos/crear", verificarSesion, postCrearPrestamo);
router.get("/prestamos/editar/:id", verificarSesion, getEditarPrestamo);
router.post("/prestamos/editar", verificarSesion, postEditarPrestamo);
router.post("/prestamos/eliminar", verificarSesion, postEliminarPrestamo);

export default router;
