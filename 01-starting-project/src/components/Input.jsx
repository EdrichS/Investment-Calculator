export default function Input({ label, ...props }) {
  return (
    <p>
      <label>
        {label}
        <br />
        <input type="number" {...props} />
      </label>
    </p>
  );
}