const Footer = () => {
  return (
    <footer className="mt-16 border-t border-border/60">
      <div className="container py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-[15px] font-medium">
        <p className="text-muted-foreground order-3 sm:order-1">
          © 2026 NEOMART – جميع الحقوق محفوظة
        </p>

        <div className="flex gap-8 order-2">
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">فيسبوك</a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">إنستغرام</a>
        </div>

        <p className="text-lg font-extrabold neomart-logo select-none order-1 sm:order-3">
          NEOMART
        </p>
      </div>
    </footer>
  );
};

export default Footer;
