
export default function Button({
  children,
  cls,
  type = "button",
  ...props }) {
  return (
    <button type={type} {...props}
      className={`btn${cls ? `-${cls}` : ''}`}>
      {children}
    </button>
  )
}
