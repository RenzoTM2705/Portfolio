import type { ReactNode } from 'react'

type FieldProps = {
  id: string
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}

export function Field({ id, label, error, required = false, children }: FieldProps) {
  return (
    <div className="grid gap-[0.45rem]">
      <label className="flex items-baseline gap-[0.35rem] text-sm font-[650] text-text" htmlFor={id}>
        {label}
        {required ? (
          <span className="text-highlight" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p
          className="flex items-start gap-[0.4rem] text-xs font-[650] leading-[1.45] text-text before:mt-[0.05rem] before:grid before:size-4 before:flex-none before:place-items-center before:rounded-full before:border before:border-current before:text-[0.62rem] before:leading-none before:content-['!']"
          id={`${id}-error`}
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}
