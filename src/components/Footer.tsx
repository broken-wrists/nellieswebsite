const Footer = () => (
  <footer className="bg-primaryDark text-primaryLight">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:px-8 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-lg font-semibold">Nellie&apos;s Cleaning Co.</p>
        <p className="text-sm text-primaryLight/80">Licensed &amp; insured • Eco-safe cleaning pros</p>
      </div>
      <div className="text-sm text-primaryLight/70">
        © {new Date().getFullYear()} Nellie&apos;s Cleaning Co. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
