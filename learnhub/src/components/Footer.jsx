import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-200 text-center  py-4 mt-8 border-t">
      <p className="text-gray-700 text-sm">
        © {new Date().getFullYear()} LearnHub. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
