// my-next-app/app/components/NavBar.tsx
import React from "react";

const NavBar = () => {
  return (
    <div>
      <header>
        <nav>
            <img src="/logo.svg" alt="Apple Logo" />

            <ul>
              {[
                {label: 'Store'},
                {label: 'Mac'},
                {label: 'iPhone'},
                {label: 'Watch'},
                {label: 'Vision'},
                {label: 'AirPods'},
              ].map((link) => {
                return (
                    <li key={link.label}>
                        <a href={link.label}>{link.label}</a>
                    </li>
                )
              })}
            </ul>
            <div className="flex-center gap-3">
                <button>
                    <img src="/search.svg" alt="Search" />
                </button>
                <button>
                    <img src="/cart.svg" alt="Cart" />
                </button>

            </div>
        </nav>
      </header>
    </div>
  );
};

export default NavBar;
