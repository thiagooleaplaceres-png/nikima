// Marca de agua del dragón tribal. La posición y opacidad de cada variante están en layout.css.
export default function Dragon({ variant }) {
  return <div className={`dragon dragon--${variant}`} aria-hidden="true" />
}
