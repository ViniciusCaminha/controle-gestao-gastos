const ADMIN_EMAILS = [
  "caminhavini@gmail.com",
  ...(import.meta.env.VITE_ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
];

export function usuarioTemPerfilAdmin(usuarioAuth, cadastroUsuario) {
  const email = usuarioAuth?.email?.toLowerCase();
  const perfil = cadastroUsuario?.perfil || cadastroUsuario?.tipo || "";

  return (
    Boolean(email && ADMIN_EMAILS.includes(email)) ||
    perfil.toLowerCase() === "admin" ||
    cadastroUsuario?.admin === true
  );
}
