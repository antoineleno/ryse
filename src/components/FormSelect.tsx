import { useEffect, useId, useRef, useState } from 'react'

type FormSelectProps = {
  name: string
  label: string
  options: readonly string[]
  placeholder?: string
  defaultValue?: string
  required?: boolean
  className?: string
}

/** Custom listbox matching CountrySelect / `.ct-code` display. */
export function FormSelect({
  name,
  label,
  options,
  placeholder = 'Choose',
  defaultValue,
  required = false,
  className,
}: FormSelectProps) {
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(
    () => defaultValue ?? null,
  )

  useEffect(() => {
    if (!open) return

    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className={`ct-code${className ? ` ${className}` : ''}`} ref={rootRef}>
      <input
        type="hidden"
        name={name}
        value={selected ?? ''}
        required={required}
      />
      <button
        type="button"
        className={`ct-code__trigger${selected ? '' : ' is-placeholder'}`}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="ct-code__value">{selected ?? placeholder}</span>
        <span className="ct-code__chev" aria-hidden="true" />
      </button>

      {open ? (
        <ul
          id={listId}
          className="ct-code__list"
          role="listbox"
          aria-label={label}
        >
          {options.map((option) => {
            const active = selected === option
            return (
              <li key={option} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`ct-code__option${active ? ' is-active' : ''}`}
                  onClick={() => {
                    setSelected(option)
                    setOpen(false)
                  }}
                >
                  {option}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
