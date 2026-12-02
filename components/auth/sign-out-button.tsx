import { signOut } from "@/app/login/actions";

/** Sign-out button for the page header (#8, #10). */
export function SignOutButton({ className = "" }: { className?: string }) {
  return (
    <form action={signOut}>
      <button type="submit" className={`text-sm underline underline-offset-4 ${className}`}>
        Logi välja
      </button>
    </form>
  );
}
