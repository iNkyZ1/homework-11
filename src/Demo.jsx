import React from "react";
import { useWindowScroll } from "./hooks/useWindowScroll";

function Demo() {
  const [scroll, scrollTo] = useWindowScroll();

  return (
    <div>
      <p>
        Scroll position x: {scroll.x}, y: {scroll.y}
      </p>

      <button onClick={() => scrollTo({ y: 0 })}>Scroll to top</button>

      <div
        style={{
          marginTop: "24px",
          height: "200vh",
          background: "linear-gradient(to bottom, #f5f5f5, #ddd)",
        }}
      >
        Прокрути страницу вниз и смотри, как меняются значения x/y.
      </div>
    </div>
  );
}

export default Demo;
