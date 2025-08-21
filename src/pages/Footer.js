const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#111827",
        color: "#ffffff",
        padding: "1rem 0",
        textAlign: "center",
        fontSize: "0.875rem",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1rem",
        }}
      >
        &copy; {new Date().getFullYear()} MyExpenseTracker. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
