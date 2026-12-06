"use client";

import { CheckCircle2, CircleAlert, Loader2, Send, X } from "lucide-react";
import { useEffect, useId, useState, type BaseSyntheticEvent } from "react";
import { useForm, type Resolver } from "react-hook-form";
import type { ContactForm as ContactValues } from "@/lib/contactSchema";
import { cn } from "@/lib/utils";
import { Button } from "./ui/Button";
import { Field } from "./ui/Field";
import { Input } from "./ui/Input";
import { Textarea } from "./ui/Textarea";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

const COMMENT_MAX = 1000;

/**
 * zod + el resolver se cargan en la primera validación (no en la carga inicial),
 * para que no bloqueen el render de la página. El esquema es el de lib/contactSchema.ts.
 */
let resolverPromise: Promise<Resolver<ContactValues>> | null = null;
const lazyZodResolver: Resolver<ContactValues> = async (values, context, options) => {
  resolverPromise ??= Promise.all([import("@hookform/resolvers/zod"), import("@/lib/contactSchema")]).then(
    ([{ zodResolver }, { contactSchema }]) => zodResolver(contactSchema) as Resolver<ContactValues>,
  );
  return (await resolverPromise)(values, context, options);
};

type Status = { kind: "success" | "error"; message: string } | null;

export function ContactForm() {
  const uid = useId();
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    phone: `${uid}-phone`,
    comment: `${uid}-comment`,
  };
  const [status, setStatus] = useState<Status>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: lazyZodResolver,
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", comment: "" },
  });

  const commentLength = watch("comment")?.length ?? 0;

  // El aviso desaparece solo tras unos segundos.
  useEffect(() => {
    if (!status) return;
    const t = window.setTimeout(() => setStatus(null), 7000);
    return () => window.clearTimeout(t);
  }, [status]);

  const onSubmit = async (values: ContactValues, event?: BaseSyntheticEvent) => {
    setStatus(null);
    const form = event?.target as HTMLFormElement | undefined;
    const honeypot = form ? new FormData(form).get("botcheck") : null;
    if (honeypot) {
      // Probable bot: fingimos éxito sin enviar nada.
      reset();
      setStatus({ kind: "success", message: "¡Gracias! Tu mensaje fue enviado." });
      return;
    }
    if (!ACCESS_KEY) {
      setStatus({
        kind: "error",
        message: "El formulario aún no está configurado. Escríbeme directamente por email o LinkedIn.",
      });
      return;
    }
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Nuevo mensaje del portafolio — ${values.name}`,
          from_name: "Portafolio",
          name: values.name,
          email: values.email,
          phone: values.phone || "—",
          message: values.comment,
          botcheck: false,
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!res.ok || !data?.success) throw new Error(data?.message ?? `HTTP ${res.status}`);
      reset();
      setStatus({ kind: "success", message: "¡Gracias! Tu mensaje fue enviado. Te responderé pronto." });
    } catch {
      setStatus({
        kind: "error",
        message: "No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos o escríbeme por email.",
      });
    }
  };

  const describedBy = (id: string, hasError: boolean, extra?: string) =>
    [hasError ? `${id}-error` : null, extra].filter(Boolean).join(" ") || undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Formulario de contacto" className="relative">
      <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
        <Field id={ids.name} label="Nombre" required error={errors.name?.message}>
          <Input
            id={ids.name}
            autoComplete="name"
            placeholder="Tu nombre"
            aria-required="true"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy(ids.name, !!errors.name)}
            {...register("name")}
          />
        </Field>
        <Field id={ids.email} label="Email" required error={errors.email?.message}>
          <Input
            id={ids.email}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="tu@email.com"
            aria-required="true"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy(ids.email, !!errors.email)}
            {...register("email")}
          />
        </Field>
        <Field id={ids.phone} label="Teléfono" optional error={errors.phone?.message} className="sm:col-span-2">
          <Input
            id={ids.phone}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+51 999 999 999"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy(ids.phone, !!errors.phone)}
            {...register("phone")}
          />
        </Field>
        <Field
          id={ids.comment}
          label="Comentario"
          required
          error={errors.comment?.message}
          className="sm:col-span-2"
          hint={
            <span
              id={`${ids.comment}-count`}
              className={cn(
                "font-mono text-xs tabular-nums",
                commentLength > COMMENT_MAX ? "text-danger" : "text-subtle",
              )}
            >
              {commentLength}/{COMMENT_MAX}
            </span>
          }
        >
          <Textarea
            id={ids.comment}
            rows={6}
            placeholder="Cuéntame sobre tu proyecto, plazos y objetivos…"
            aria-required="true"
            aria-invalid={errors.comment ? true : undefined}
            aria-describedby={describedBy(ids.comment, !!errors.comment, `${ids.comment}-count`)}
            {...register("comment")}
          />
        </Field>
      </div>

      {/* Honeypot: invisible para personas, tentador para bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-botcheck`}>No completes este campo</label>
        <input id={`${uid}-botcheck`} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-subtle">
          <span className="text-danger" aria-hidden="true">*</span> Campos obligatorios
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting} className="sm:min-w-48">
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Enviando…
            </>
          ) : (
            <>
              Enviar mensaje
              <Send aria-hidden="true" className="size-4" />
            </>
          )}
        </Button>
      </div>

      <div role="status" aria-live="polite" className="mt-4 empty:hidden">
        {status && (
          <div
            className={cn(
              "flex items-start gap-3 rounded-2xl border p-4 text-sm",
              status.kind === "success"
                ? "border-success/30 bg-success/10 text-fg"
                : "border-danger/30 bg-danger/10 text-fg",
            )}
          >
            {status.kind === "success" ? (
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
            ) : (
              <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-danger" />
            )}
            <p className="flex-1">{status.message}</p>
            <button
              type="button"
              onClick={() => setStatus(null)}
              aria-label="Cerrar aviso"
              className="-m-1 rounded-md p-1 text-subtle hover:text-fg"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
