import { cn } from "@/lib/utils";

const fieldClassName =
  "min-h-11 w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent/60 focus:ring-2 focus:ring-accent/20";

type SharedFieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
};

type FormFieldInputProps = SharedFieldProps &
  Omit<React.ComponentProps<"input">, "id" | "className"> & {
    as?: "input";
  };

type FormFieldTextareaProps = SharedFieldProps &
  Omit<React.ComponentProps<"textarea">, "id" | "className"> & {
    as: "textarea";
  };

export function FormField(props: FormFieldInputProps | FormFieldTextareaProps) {
  const errorId = props.error ? `${props.id}-error` : undefined;
  const describedBy = errorId;

  return (
    <div>
      <label htmlFor={props.id} className="mb-2 block text-sm font-medium">
        {props.label}
      </label>
      {props.as === "textarea" ? (
        <textarea
          {...omitFieldChrome(props)}
          id={props.id}
          aria-invalid={Boolean(props.error)}
          aria-describedby={describedBy}
          className={cn(
            fieldClassName,
            "resize-y",
            props.error && "border-danger/70",
            props.className,
          )}
        />
      ) : (
        <input
          {...omitFieldChrome(props)}
          id={props.id}
          aria-invalid={Boolean(props.error)}
          aria-describedby={describedBy}
          className={cn(
            fieldClassName,
            props.error && "border-danger/70",
            props.className,
          )}
        />
      )}
      {props.error ? (
        <p id={errorId} className="mt-2 text-sm text-danger">
          {props.error}
        </p>
      ) : null}
    </div>
  );
}

function omitFieldChrome<T extends SharedFieldProps>(props: T) {
  const { id, label, error, className, as, ...fieldProps } = props as T & {
    as?: string;
  };
  void id;
  void label;
  void error;
  void className;
  void as;
  return fieldProps;
}
