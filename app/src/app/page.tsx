import { redirect } from "next/navigation";

// Root redirects to the employee dashboard.
// In production this would check auth and redirect based on role.
export default function Home() {
  redirect("/dashboard");
}
