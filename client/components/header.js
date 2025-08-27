import Link from "next/link";

export default ({ currentUser }) => {
  const links = [
    !currentUser && { label: "Sign Up", href: "/auth/signup" },
    !currentUser && { label: "Sign In", href: "/auth/signin" },
    currentUser && { label: "Sell Ticket", href: "/tickets/new" },
    currentUser && { label: "My Orders", href: "/orders" },
    currentUser && { label: "Sign Out", href: "/auth/signout" },
  ]
    .filter((linkConfig) => linkConfig)
    .map((linkConfig) => {
      return (
        <li className="nav-item" key={linkConfig.href}>
          <Link href={linkConfig.href}>
            <a className="nav-link">{linkConfig.label}</a>
          </Link>
        </li>
      );
    });

  return (
    <nav className="navbar navbar-light bg-light">
      <Link href="/">
        <a className="navbar-brand">GitTix</a>
      </Link>

      <div className="d-flex justify-content-end">
        <ul className="nav d-flex align-items-center">
          {links}
          {currentUser && (
            <li className="nav-item">
              <span className="nav-link text-info">
                Welcome, {currentUser.email}
              </span>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};
