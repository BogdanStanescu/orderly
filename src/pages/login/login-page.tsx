import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { NEXT_PAGE_PARAMETER, ROUTES } from "@/constants/routes";
import {
  CARD_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  SECONDARY_BUTTON_CLASS_NAME,
} from "@/constants/styles";
import { auth } from "@/lib/firebase";
import { Logo } from "@/components/logo/logo";

const INPUT_CLASS_NAME =
  "h-11 w-full rounded-xl border border-line px-3 outline-none focus:border-brand-600";

const LoginPage = () => {
  const navigate = useNavigate();
  const [searchParameters] = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter =
      event.nativeEvent instanceof SubmitEvent
        ? event.nativeEvent.submitter
        : null;
    const form = new FormData(event.currentTarget);
    const email = `${form.get("email")}`;
    const password = `${form.get("password")}`;
    const isNewAccount = submitter?.getAttribute("value") === "create";

    setIsSubmitting(true);
    setError(null);

    try {
      await (
        isNewAccount
          ? createUserWithEmailAndPassword
          : signInWithEmailAndPassword
      )(auth, email, password);
      navigate(searchParameters.get(NEXT_PAGE_PARAMETER) ?? ROUTES.home, {
        replace: true,
      });
    } catch (signInError) {
      setError(
        signInError instanceof Error
          ? signInError.message
          : "Signing in didn't work. Try again.",
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-surface px-4">
      <Logo />

      <form
        onSubmit={handleSubmit}
        className={`${CARD_CLASS_NAME} flex w-full max-w-sm flex-col gap-4 p-6`}
      >
        <h1 className="text-xl font-bold">Sign in</h1>

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={INPUT_CLASS_NAME}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Password
          <input
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete="current-password"
            className={INPUT_CLASS_NAME}
          />
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          value="sign-in"
          disabled={isSubmitting}
          className={PRIMARY_BUTTON_CLASS_NAME}
        >
          Sign in
        </button>
        <button
          type="submit"
          value="create"
          disabled={isSubmitting}
          className={SECONDARY_BUTTON_CLASS_NAME}
        >
          Create an account
        </button>

        <p className="text-xs text-muted">
          This is a demo store. Use any email. Nothing is sent to it.
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
