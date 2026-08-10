/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface AnimatedLinkProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  underlineColor?: string;
  target?: string;
  rel?: string;
}

export default function AnimatedLink({
  children,
  href,
  onClick,
  className = "",
  underlineColor = "bg-amber-400",
  target,
  rel,
}: AnimatedLinkProps) {
  const content = (
    <span className={`group relative inline-flex items-center cursor-pointer ${className}`}>
      <span>{children}</span>
      <span
        className={`absolute bottom-0 left-0 h-[2px] w-full scale-x-0 ${underlineColor} transition-transform duration-300 ease-out origin-bottom-right group-hover:origin-bottom-left group-hover:scale-x-100`}
      />
    </span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} target={target} rel={rel} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} type="button" className="inline-block text-left">
      {content}
    </button>
  );
}
