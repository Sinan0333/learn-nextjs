interface Props {
  children: React.ReactNode;
}
export default function ProductLayout({ children }: Props) {
  return (
    <div style={{ display: "flex" }}>
      <nav
        style={{
          backgroundColor: "AccentColor",
          padding: "1rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}>
        Product Nav
      </nav>
      {children}
    </div>
  );
}
