"use client";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-[#1a0a05] to-black text-gray-300 px-8 py-12 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Anime Menu */}
        <div>
          <h3 className="text-white font-semibold mb-3">Anime Menu</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="#">Browser Anime</a>
            </li>
            <li>
              <a href="#">Browser Video</a>
            </li>
            <li>
              <a href="#">Release Episode</a>
            </li>
            <li>
              <a href="#">New Episode</a>
            </li>
            <li>
              <a href="#">Browser Popular</a>
            </li>
          </ul>
        </div>

        {/* Connect With Us */}
        <div>
          <h3 className="text-white font-semibold mb-3">Connect With Us</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="#">Facebook</a>
            </li>
            <li>
              <a href="#">Tiktok</a>
            </li>
            <li>
              <a href="#">Youtube</a>
            </li>
            <li>
              <a href="#">Instagram</a>
            </li>
            <li>
              <a href="#">Github</a>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="#">About Temabanua</a>
            </li>
            <li>
              <a href="#">Template Free</a>
            </li>
            <li>
              <a href="#">Free Video Stock</a>
            </li>
            <li>
              <a href="#">License Terms</a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold mb-3">Support</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="#">Contact Us</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Help Center</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-400">
        <p>SONY PICTURES © Animed, LLC</p>
        <p className="text-yellow-500 mt-1">
          Blogger Template by{" "}
          <a href="#" className="hover:underline">
            Temabanua
          </a>
        </p>
      </div>
    </footer>
  );
};
