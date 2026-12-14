// "use client";

// import Link from "next/link";
// import Image from "next/image"; 
// import { usePathname } from "next/navigation";
// import { Fragment, useEffect, useRef, useState } from "react";
// import { useCurrentUser } from "@/hooks/useAuth";

// import type { MenuPetType } from "@/types/menu";
// import {
//   BagIcon,
//   ChevronIcon,
//   MenuIcon,
//   UserIcon,
//   HeartIcon,
// } from "./icons";
// import MobileDrawer from "./mobile-drawer";
// import styles from "./navbar.module.css";

// interface NavbarClientProps {
//   menu: MenuPetType[];
//   cartCount?: number;
//   wishlistCount?: number;
// }

// export default function NavbarClient({
//   menu,
//   cartCount = 0,
//   wishlistCount = 0,
// }: NavbarClientProps) {
//   const pathname = usePathname();

//   // 1. Mounted state (Hydration fix ke liye)
//   const [mounted, setMounted] = useState(false);
//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   const { data: userData } = useCurrentUser();
//   const user = userData?.user;

//   // 2. Initials Logic
//   const isLoggedIn = mounted && !!user;
//   const initials = user
//     ? `${user.first_name?.[0] || ""}${user.last_name?.[0] || ""}`.toUpperCase()
//     : "";

//   const [activeId, setActiveId] = useState<number | null>(null);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const clearTimer = () => {
//     if (closeTimer.current) {
//       clearTimeout(closeTimer.current);
//       closeTimer.current = null;
//     }
//   };

//   const openMega = (id: number) => {
//     clearTimer();
//     setActiveId(id);
//   };

//   const scheduleClose = () => {
//     clearTimer();
//     closeTimer.current = setTimeout(() => setActiveId(null), 120);
//   };

//   const closeAll = () => {
//     clearTimer();
//     setActiveId(null);
//     setMobileOpen(false);
//   };

//   useEffect(() => { closeAll(); }, [pathname]);
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 8);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);
//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeAll(); };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);
//   useEffect(() => {
//     const mq = window.matchMedia("(min-width: 1025px)");
//     const onChange = (e: MediaQueryListEvent) => { if (e.matches) setMobileOpen(false); };
//     mq.addEventListener("change", onChange);
//     return () => mq.removeEventListener("change", onChange);
//   }, []);
//   useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";
//     return () => { document.body.style.overflow = ""; };
//   }, [mobileOpen]);

//   const petHref = (slug: string) => `/shop/${slug}`;
//   const cartBadgeText = cartCount > 99 ? "99+" : String(cartCount);
//   const wishlistBadgeText = wishlistCount > 99 ? "99+" : String(wishlistCount);

//   const renderSimpleLink = (href: string, label: string) => {
//     const current = pathname === href;
//     return (
//       <li className={styles.menuItem} onMouseEnter={() => setActiveId(null)}>
//         <Link href={href} aria-current={current ? "page" : undefined}
//           className={`${styles.menuLink} ${current ? styles.menuLinkCurrent : ""}`}>
//           {label}
//         </Link>
//       </li>
//     );
//   };

//   return (
//     <header
//       className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
//       onMouseLeave={scheduleClose}
//       onBlur={(e) => {
//         if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActiveId(null);
//       }}
//     >
//       <nav className={styles.nav} aria-label="Main navigation">
//         <button type="button" className={`${styles.iconButton} ${styles.burger}`}
//           aria-label="Open menu" aria-expanded={mobileOpen} aria-controls="mobile-drawer"
//           onClick={() => setMobileOpen(true)}>
//           <MenuIcon />
//         </button>

//         <Link href="/" className={styles.logo}>
//           <Image src="/logo/logo.png" alt="Pawnectra Logo" width={140} height={40} priority className={styles.logoImage} />
//         </Link>

//         <ul className={styles.menu}>
//           <Fragment key="home">{renderSimpleLink("/", "Home")}</Fragment>
//           {menu.map((p) => {
//             const isActive = activeId === p.id;
//             return (
//               <li key={p.id} className={styles.menuItem} onMouseEnter={() => openMega(p.id)}>
//                 <Link href={petHref(p.slug)}
//                   className={`${styles.menuLink} ${isActive ? styles.menuLinkActive : ""}`}
//                   aria-haspopup="true" aria-expanded={isActive} onFocus={() => openMega(p.id)}>
//                   {p.name}
//                   <ChevronIcon className={styles.chevron} />
//                 </Link>
//                 {isActive && (
//                   <div className={styles.mega}>
//                     <div className={styles.megaInner}>
//                       <div className={styles.megaColumns}>
//                         {p.categories.map((c) => {
//                           const catHref = `${petHref(p.slug)}/${c.slug}`;
//                           return (
//                             <div key={c.id} className={styles.megaColumn}>
//                               <Link href={catHref} className={styles.colTitle} onClick={closeAll}>{c.name}</Link>
//                               {c.children.length > 0 && (
//                                 <ul className={styles.subList}>
//                                   {c.children.map((s) => (
//                                     <li key={s.id}>
//                                       <Link href={`${catHref}/${s.slug}`} className={styles.subLink} onClick={closeAll}>{s.name}</Link>
//                                     </li>
//                                   ))}
//                                 </ul>
//                               )}
//                             </div>
//                           );
//                         })}
//                       </div>
//                       <Link href={petHref(p.slug)} className={styles.promo} onClick={closeAll}>
//                         <span className={styles.promoLabel}>Everything for your</span>
//                         <span className={styles.promoTitle}>{p.name}</span>
//                         <span className={styles.promoCta}>Shop all {p.name} &rarr;</span>
//                       </Link>
//                     </div>
//                   </div>
//                 )}
//               </li>
//             );
//           })}
//           <Fragment key="shop">{renderSimpleLink("/shop", "Shop")}</Fragment>
//           <Fragment key="about">{renderSimpleLink("/about", "About")}</Fragment>
//         </ul>

//         <div className={styles.actions}>
//           {/* Dynamic Account Profile Link */}
//           <Link
//             href={isLoggedIn ? "/profile" : "/login"}
//             className={styles.iconButton}
//             aria-label={isLoggedIn ? "My Profile" : "Login"}
//           >
//             {isLoggedIn ? (
//               <span className={styles.userAvatar}>{initials}</span>
//             ) : (
//               <UserIcon />
//             )}
//           </Link>

//           <Link href="/wishlist" className={styles.iconButton} aria-label={`Wishlist, ${wishlistCount} items`}>
//             <HeartIcon />
//             {wishlistCount > 0 && <span className={styles.badge}>{wishlistBadgeText}</span>}
//           </Link>

//           <Link href="/cart" className={styles.iconButton} aria-label={`Cart, ${cartCount} items`}>
//             <BagIcon />
//             {cartCount > 0 && <span className={styles.badge}>{cartBadgeText}</span>}
//           </Link>
//         </div>
//       </nav>

//       <MobileDrawer
//         menu={menu}
//         open={mobileOpen}
//         cartCount={cartCount}
//         wishlistCount={wishlistCount}
//         user={user} 
//         onClose={() => setMobileOpen(false)}
//       />
//     </header>
//   );
// }


















"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { sortMenu } from "@/lib/sortMenu";
import { useTheme } from "@/app/providers/ThemeProvider";
import { useCurrentUser } from "@/hooks/useAuth";
import { useMenu } from "@/hooks/useMenu";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { getImageUrl } from "@/lib/imageUrl";

import type { MenuPetType } from "@/types/menu";
import {
  BagIcon,
  ChevronIcon,
  MenuIcon,
  UserIcon,
  HeartIcon,
} from "./icons";
import MobileDrawer from "./mobile-drawer";
import styles from "./navbar.module.css";

export default function NavbarClient() {
  const { theme } = useTheme();
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Cart & Wishlist Hooks
  const { totalItems: cartCount, isMounted: isCartMounted } = useCart();
  const { wishlist, isMounted: isWishlistMounted } = useWishlist();

  const { data: userData } = useCurrentUser();
  const user = userData?.user;

  const { data: menuData, isLoading: isMenuLoading } = useMenu();
  const menu = useMemo(() => sortMenu(menuData || []), [menuData]);

  const isLoggedIn = mounted && !!user;
  const initials = user
    ? `${user.first_name?.[0] || ""}${user.last_name?.[0] || ""}`.toUpperCase()
    : "";

  const [activeId, setActiveId] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getPetImage = (p: any) => {
  const raw = p.image_path || p.image_url;
  if (!raw) return null;
  const match = raw.match(/\/storage\/(.+)$/);
  return getImageUrl(match ? match[1] : raw);
};

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMega = (id: number) => {
    clearTimer();
    setActiveId(id);
  };

  const scheduleClose = () => {
    clearTimer();
    closeTimer.current = setTimeout(() => setActiveId(null), 120);
  };

  const closeAll = () => {
    clearTimer();
    setActiveId(null);
    setMobileOpen(false);
  };

  useEffect(() => { closeAll(); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeAll(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1025px)");
    const onChange = (e: MediaQueryListEvent) => { if (e.matches) setMobileOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const petHref = (slug: string) => `/shop/${slug}`;

  // Dynamic Counts (sirf mount hone ke baad show karein taaki hydration error na aaye)
  const displayCartCount = isCartMounted ? cartCount : 0;
  const displayWishlistCount = isWishlistMounted ? wishlist.length : 0;

  const cartBadgeText = displayCartCount > 99 ? "99+" : String(displayCartCount);
  const wishlistBadgeText = displayWishlistCount > 99 ? "99+" : String(displayWishlistCount);

  const renderSimpleLink = (href: string, label: string) => {
    const current = pathname === href;
    return (
      <li className={styles.menuItem} onMouseEnter={() => setActiveId(null)}>
        <Link href={href} aria-current={current ? "page" : undefined}
          className={`${styles.menuLink} ${current ? styles.menuLinkCurrent : ""}`}>
          {label}
        </Link>
      </li>
    );
  };

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      onMouseLeave={scheduleClose}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActiveId(null);
      }}
    >
      <nav className={styles.nav} aria-label="Main navigation">
        <button type="button" className={`${styles.iconButton} ${styles.burger}`}
          aria-label="Open menu" aria-expanded={mobileOpen} aria-controls="mobile-drawer"
          onClick={() => setMobileOpen(true)}>
          <MenuIcon />
        </button>

        <Link href="/" className={styles.logo}>
          <Image
            src={
              theme === "dark"
                ? "/logo/logo-dark.png"
                : "/logo/logo-light.png"
            }
            alt="Pawnectra Logo"
            width={140}
            height={40}
            priority
            className={styles.logoImage}
          />
        </Link>

        <ul className={styles.menu}>
          <Fragment key="home">{renderSimpleLink("/", "Home")}</Fragment>

          {isMenuLoading ? (
            <li className={styles.menuItem}>
              <span className={styles.menuLink}>Loading...</span>
            </li>
          ) : (
            menu.map((p: any) => {
              const isActive = activeId === p.id;
              const hasCategories = p.categories && p.categories.length > 0;

              return (
                <li
                  key={p.id}
                  className={styles.menuItem}
                  onMouseEnter={() => hasCategories ? openMega(p.id) : setActiveId(null)}
                >
                  <Link
                    href={petHref(p.slug)}
                    className={`${styles.menuLink} ${isActive ? styles.menuLinkActive : ""}`}
                    aria-haspopup={hasCategories ? "true" : undefined}
                    aria-expanded={hasCategories ? isActive : undefined}
                  >
                    {p.name}
                    {hasCategories && <ChevronIcon className={styles.chevron} />}
                  </Link>

                  {isActive && hasCategories && (
                    <div className={styles.mega}>
                      <div className={styles.megaInner}>
                        <div className={styles.megaColumns}>
                          {p.categories.map((c: any) => {
                            const catHref = `${petHref(p.slug)}/${c.slug}`;
                            return (
                              <div key={c.id} className={styles.megaColumn}>
                                <Link href={catHref} className={styles.colTitle} onClick={closeAll}>{c.name}</Link>
                                {c.children.length > 0 && (
                                  <ul className={styles.subList}>
                                    {c.children.map((s: any) => (
                                      <li key={s.id}>
                                        <Link href={`${catHref}/${s.slug}`} className={styles.subLink} onClick={closeAll}>{s.name}</Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        {(() => {
  const petImg = getPetImage(p);
  return (
    <Link href={petHref(p.slug)} className={styles.promo} onClick={closeAll}>
      {petImg && (
        <Image
          src={petImg}
          alt={p.name}
          fill
          unoptimized
          sizes="300px"
          className={styles.promoImage}
        />
      )}
      <span className={styles.promoOverlay} aria-hidden="true" />
      <span className={styles.promoContent}>
        <span className={styles.promoLabel}>Everything for your</span>
        <span className={styles.promoTitle}>{p.name}</span>
        <span className={styles.promoCta}>Shop all {p.name} &rarr;</span>
      </span>
    </Link>
  );
})()}
                      </div>
                    </div>
                  )}
                </li>
              );
            })
          )}

          <Fragment key="shop">{renderSimpleLink("/shop", "Shop")}</Fragment>
          <Fragment key="about">{renderSimpleLink("/about", "About")}</Fragment>
        </ul>

        <div className={styles.actions}>
          <Link
            href={isLoggedIn ? "/profile" : "/login"}
            className={styles.iconButton}
            aria-label={isLoggedIn ? "My Profile" : "Login"}
          >
            {isLoggedIn ? (
              <span className={styles.userAvatar}>{initials}</span>
            ) : (
              <UserIcon />
            )}
          </Link>

          {/* Dynamic Wishlist Count */}
          <Link href="/wishlist" className={styles.iconButton} aria-label={`Wishlist, ${displayWishlistCount} items`}>
            <HeartIcon />
            {displayWishlistCount > 0 && <span className={styles.badge}>{wishlistBadgeText}</span>}
          </Link>

          {/* Dynamic Cart Count */}
          <Link href="/cart" className={styles.iconButton} aria-label={`Cart, ${displayCartCount} items`}>
            <BagIcon />
            {displayCartCount > 0 && <span className={styles.badge}>{cartBadgeText}</span>}
          </Link>
        </div>
      </nav>

      <MobileDrawer
        menu={menu}
        open={mobileOpen}
        cartCount={displayCartCount}
        wishlistCount={displayWishlistCount}
        user={user}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}

