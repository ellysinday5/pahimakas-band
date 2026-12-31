const links = ["Home", "Members", "Music", "Gig", "Contact"];

export default function Navbar() {
  return (
    <nav className="navbar">
      {links.map((label) => (
        <a key={label} href={`#${label.toLowerCase()}`}>
          {label}
        </a>
      ))}
    </nav>
  );
}