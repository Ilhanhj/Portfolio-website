/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 select-none bg-black bg-[radial-gradient(ellipse_at_center_right,_var(--tw-gradient-stops))] from-neutral-800/20 via-black to-black">
      {/* Soft Studio Spotlight Layer at Center/Bottom Right */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_right,rgba(255,255,255,0.05)_0%,rgba(38,38,38,0.15)_30%,rgba(0,0,0,1)_75%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(115,115,115,0.08)_0%,rgba(0,0,0,0.85)_55%,rgba(0,0,0,1)_100%)] pointer-events-none" />
    </div>
  );
}

