import { useCallback, useState } from "react";
import { z } from "zod";
import { ApiError } from "../api/client";

type FormValues = Record<string, string>;
type FieldErrors = Record<string, string>;

function collectErrors<S extends z.ZodType>(
  schema: S,
  values: z.input<S>,
): FieldErrors {
  const result = schema.safeParse(values);
  if (result.success) return {};

  return result.error.issues.reduce<FieldErrors>((errors, issue) => {
    const field = issue.path.map(String).join(".");
    if (field && !errors[field]) errors[field] = issue.message;
    return errors;
  }, {});
}

export function useValidatedForm<S extends z.ZodObject<z.ZodRawShape>>(
  schema: S,
  initialValues: z.input<S>,
) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const setFieldValue = useCallback(
    (field: string, value: string) => {
      setValues((current) => {
        const nextValues = { ...current, [field]: value } as z.input<S>;
        if (touched[field] || isSubmitted) {
          setErrors(collectErrors(schema, nextValues));
        }
        return nextValues;
      });
      setFormError("");
    },
    [isSubmitted, schema, touched],
  );

  const validateField = useCallback(
    (field: string) => {
      setTouched((current) => ({ ...current, [field]: true }));
      setErrors(collectErrors(schema, values));
    },
    [schema, values],
  );

  const submit = useCallback(
    async (onValid: (values: z.output<S>) => Promise<void> | void) => {
      setIsSubmitted(true);
      setTouched(
        Object.keys(values as FormValues).reduce<Record<string, boolean>>(
          (fields, field) => ({ ...fields, [field]: true }),
          {},
        ),
      );
      const validationErrors = collectErrors(schema, values);
      setErrors(validationErrors);
      setFormError("");
      if (Object.keys(validationErrors).length > 0) return false;

      const parsed = schema.safeParse(values);
      if (!parsed.success) return false;

      setIsSubmitting(true);
      try {
        await onValid(parsed.data);
        return true;
      } catch (error) {
        if (error instanceof ApiError && error.fieldErrors.length > 0) {
          const nextErrors = { ...errors };
          let hasFormError = false;
          for (const fieldError of error.fieldErrors) {
            if (fieldError.field in values) {
              nextErrors[fieldError.field] = fieldError.message;
            } else {
              hasFormError = true;
            }
          }
          setErrors(nextErrors);
          if (hasFormError) setFormError(error.message);
        } else {
          setFormError(
            error instanceof Error ? error.message : "Unable to submit the form.",
          );
        }
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [errors, schema, values],
  );

  const getFieldError = useCallback(
    (field: string) =>
      touched[field] || isSubmitted ? errors[field] ?? "" : "",
    [errors, isSubmitted, touched],
  );

  return {
    values,
    errors,
    touched,
    formError,
    isSubmitting,
    isSubmitted,
    setFieldValue,
    validateField,
    submit,
    getFieldError,
    setFormError,
  };
}
