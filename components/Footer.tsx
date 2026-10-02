export default function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-footer px-4 py-4 text-center text-xs text-text">
       © {new Date().getFullYear()}  
          <span className="text-xs font-black tracking-wide text-primary"> Samiha</span>.
          {" "}  All Rights Reserved.
    </footer>
  );
}