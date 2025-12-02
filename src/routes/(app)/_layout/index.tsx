import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/_layout/")({
  component: HomePage,
});

function HomePage() {
  return <div>Home Page</div>;
}
