import { useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../services/firebase";
import { AuthContext } from "./authContextObject";

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (usuarioAtual) => {
      setUsuario(usuarioAtual);
      setCarregando(false);
    });
  }, []);

  async function entrar(email, senha) {
    await signInWithEmailAndPassword(auth, email, senha);
  }

  async function cadastrar(nome, email, senha) {
    const credencial = await createUserWithEmailAndPassword(auth, email, senha);
    await updateProfile(credencial.user, { displayName: nome });
    return credencial.user;
  }

  async function recuperarSenha(email) {
    await sendPasswordResetEmail(auth, email);
  }

  async function sair() {
    await signOut(auth);
  }

  const valor = useMemo(
    () => ({
      usuario,
      carregando,
      autenticado: Boolean(usuario),
      entrar,
      cadastrar,
      recuperarSenha,
      sair,
    }),
    [usuario, carregando]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
