export default function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-footer px-4 py-4 text-center text-sm text-text">
      © {new Date().getFullYear()}{" "}
      <span className="text-sm font-black tracking-wide text-primary">Samiha</span>.
      {" "}All Rights Reserved.
    </footer>
  );
}