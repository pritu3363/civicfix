import LoginForm from "./LoginForm";
import { googleEnabled } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default function Login() {
  return <LoginForm google={googleEnabled()} />;
}
