const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border bg-card/50">
      <div className="container mx-auto text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Manikumar Mahankali. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
