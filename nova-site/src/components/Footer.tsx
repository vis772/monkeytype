import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white/50 backdrop-blur-sm">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="col-span-1 md:col-span-2">
              <h3 className="mb-4 text-2xl font-bold text-primary-dark">
                Monkeytype Nova
              </h3>
              <p className="mb-4 max-w-md text-gray-600">
                Modern typing experience for enthusiasts and professionals.
                Practice, improve, and track your typing skills.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-primary-dark">Product</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Home
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-primary-dark">Community</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com/monkeytype"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://discord.gg/monkeytype"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Discord
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/monkeytype"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 transition-colors hover:text-primary"
                  >
                    Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>
              © {currentYear} Monkeytype Nova. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
