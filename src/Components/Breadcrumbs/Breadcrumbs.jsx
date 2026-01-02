import { Link, useLocation } from "react-router-dom";

export default function Breadcrumbs() {
  const location = useLocation();

  if (location.pathname === "/") return null;

  const pathnames = location.pathname.split("/").filter(x => x);

  return (
    <div
      className="breadcrumb-wrapper d-flex align-items-center justify-content-center"
      style={{
        backgroundImage: "url('/src/assets/PIXI - ENJOY EVERY STEP/breadcrumb-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "120px",
      }}
    >
      <div className="container text-center">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center mb-0 bg-transparent">
            <li className="breadcrumb-item">
              <Link to="/" className="text-black fw-semibold text-decoration-none">
                Home
              </Link>
            </li>

            {pathnames.map((value, index) => {
              const to = `/${pathnames.slice(0, index + 1).join("/")}`;
              const isLast = index === pathnames.length - 1;

              const label = value
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, str => str.toUpperCase());

              return (
                <li
                  key={to}
                  className={`breadcrumb-item ${
                    isLast ? "active text-black-50" : ""
                  }`}
                >
                  {isLast ? (
                    label
                  ) : (
                    <Link
                      to={to}
                      className="text-black fw-semibold text-decoration-none"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}
