import { HeaderActions } from "./HeaderActions";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export const Navbar = () => (
  <header className="sticky top-0 z-40 border-b border-line/60 bg-beige">
    <div className="wrap flex min-h-16 items-center justify-between gap-2 sm:min-h-20 lg:min-h-[6.25rem]">
      <div className="flex items-center gap-1">
        <MobileMenu />
        <Logo />
      </div>
      <NavLinks />
      <HeaderActions />
    </div>
  </header>
);
