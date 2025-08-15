import { Facebook, Instagram, Twitter } from "lucide-react";

const footerSections = [
  {
    title: "Services",
    items: ["Email Marketing", "Campaigns", "Branding"],
  },
  {
    title: "Furniture",
    items: ["Beds", "Chair", "All"],
  },
  {
    title: "Follow Us",
    items: [
      { text: "Facebook", icon: "/001-facebook.png" },
      { text: "Twitter", icon: "/003-twitter.png" },
      { text: "Instagram", icon: "/004-instagram.png" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="bg-[#f7f7f7] py-12">
      <div className="flex flex-col items-center justify-around lg:flex-row lg:px-50">
        <div>
          <div className="mb-4 text-4xl font-semibold">Panto</div>
          <p className="max-w-xs text-sm leading-6 font-medium tracking-[0] text-[#1e1e1e] opacity-80">
            The advantage of hiring a workspace with us is that it gives you
            comfortable service and all-around facilities.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-orange-500">
            Services
          </h3>
          <ul className="flex flex-col gap-5 text-sm text-gray-600">
            <li>Branding</li>
            <li>Design</li>
            <li>Marketing</li>
          </ul>
        </div>

        {/* Furniture */}
        <div>
          <h3 className="mb-4 text-sm font-semibold text-orange-500">
            Furniture
          </h3>
          <ul className="flex flex-col gap-5 text-sm text-gray-600">
            <li>Chairs</li>
            <li>Beds</li>
            <li>Sofas</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-orange-500">Follow</h3>
          <div className="flex flex-col gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <a href="#" className="hover:text-orange-500">
                <Facebook size={20} />
              </a>
              <div>Facebook</div>
            </div>
            <div className="flex items-center gap-2">
              <a href="#" className="hover:text-orange-500">
                <Instagram size={20} />
              </a>
              <div>Instagram</div>
            </div>
            <div className="flex items-center gap-2">
              <a href="#" className="hover:text-orange-500">
                <Twitter size={20} />
              </a>
              <div>Twitter</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between px-4 pt-6 text-sm text-gray-500 md:flex-row">
        <p>Copyright © 2021</p>
        <div className="mt-4 flex space-x-6 md:mt-0">
          <a href="#" className="hover:text-orange-500">
            Terms & Conditions
          </a>
          <a href="#" className="hover:text-orange-500">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};
