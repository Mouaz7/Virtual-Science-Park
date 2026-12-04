"use client";

type Account = { email: string; role: string; label: string };

/** The demo accounts as buttons: one click puts the address in the form and moves on to the password. */
export function DemoAccountList({ accounts }: { accounts: Account[] }) {
  function fill(email: string) {
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    if (emailInput instanceof HTMLInputElement) emailInput.value = email;
    if (passwordInput instanceof HTMLInputElement) passwordInput.focus();
  }

  return (
    <ul className="mt-3 flex flex-col gap-1">
      {accounts.map((a) => (
        <li key={a.email}>
          <button
            type="button"
            onClick={() => fill(a.email)}
            title={a.label}
            className="flex w-full flex-wrap items-baseline justify-between gap-x-3 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span className="font-mono break-all text-foreground">{a.email}</span>
            <span>{a.role}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
