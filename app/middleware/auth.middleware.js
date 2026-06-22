/**
 * Middleware para verificar si existe una sesión activa.
 * Si el usuario tiene token en sesión, continúa. Si no, redirige al login.
 */
export function verificarSesion(req, res, next) {
    if (req.session.token) {
        next();
    } else {
        res.redirect("/");
    }
}
