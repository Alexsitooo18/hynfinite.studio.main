import { BuilderComponent, builder } from "@builder.io/react";

builder.init("328f47e57898413488ad0121eab602ee"); // tu API key

function App() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <BuilderComponent model="page" />
    </div>
  );
}

export default App;
