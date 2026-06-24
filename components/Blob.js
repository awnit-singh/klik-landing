// Signature Klik brand shape: a soft, asymmetric organic blob.
// Used as floating background decoration throughout the page.
export default function Blob({ style }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        borderRadius: "42% 58% 63% 37% / 48% 42% 58% 52%",
        ...style,
      }}
    />
  );
}
